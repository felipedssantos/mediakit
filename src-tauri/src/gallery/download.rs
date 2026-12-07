use std::fs;
use std::path::{Path, PathBuf};
use std::sync::Arc;
use std::time::Duration;

use tauri::AppHandle;
use uuid::Uuid;

use crate::presets::image::{append_image, image_format_from};
use crate::queue::JobQueue;
use crate::sidecar::{spawn_sidecar, stream_lines};
use crate::types::{EncodeOptions, ImageDownloadJob, ImageDownloadOptimization, JobStatus};

const BROWSER_UA: &str =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

struct TempFileGuard(PathBuf);

impl Drop for TempFileGuard {
    fn drop(&mut self) {
        if self.0.exists() {
            let _ = fs::remove_file(&self.0);
        }
    }
}

pub fn sanitize_image_stem(raw: &str) -> String {
    let cleaned: String = raw
        .chars()
        .map(|c| match c {
            '<' | '>' | ':' | '"' | '/' | '\\' | '|' | '?' | '*' => '_',
            c if c.is_control() => ' ',
            other => other,
        })
        .collect();
    let collapsed = cleaned.split_whitespace().collect::<Vec<_>>().join(" ");
    let trimmed = collapsed.trim_matches(['.', ' ', '_']);
    if trimmed.is_empty() {
        return "imagem".to_string();
    }
    trimmed.chars().take(80).collect()
}

pub fn unique_output_path(dir: &Path, stem: &str, ext: &str) -> PathBuf {
    let clean_ext = ext.trim_start_matches('.').to_ascii_lowercase();
    let ext = if clean_ext.is_empty() {
        "jpg"
    } else {
        clean_ext.as_str()
    };
    let first = dir.join(format!("{stem}.{ext}"));
    if !first.exists() {
        return first;
    }
    for n in 2..10_000 {
        let candidate = dir.join(format!("{stem} ({n}).{ext}"));
        if !candidate.exists() {
            return candidate;
        }
    }
    dir.join(format!("{stem}_{}.{ext}", Uuid::new_v4()))
}

pub fn build_encode_options(opt: &ImageDownloadOptimization) -> EncodeOptions {
    let preset_id = opt
        .preset_id
        .clone()
        .filter(|s| !s.trim().is_empty())
        .unwrap_or_else(|| "img_compress_web".to_string());

    EncodeOptions {
        preset_id,
        crf: None,
        video_codec: None,
        audio_codec: None,
        audio_bitrate: None,
        resolution: opt.resolution.clone(),
        use_gpu: Some(false),
        quality: opt.quality,
        image_format: opt.image_format.clone(),
        container: None,
    }
}

pub async fn run_download(
    app: AppHandle,
    queue: Arc<JobQueue<ImageDownloadJob>>,
    job: ImageDownloadJob,
) {
    if queue.is_cancelled(&job.id) {
        queue.finish_job(&job.id, JobStatus::Cancelled, None);
        return;
    }

    let optimize = job.optimization.mode == "optimize";
    let output_dir = PathBuf::from(&job.output_dir);
    if let Err(err) = fs::create_dir_all(&output_dir) {
        queue.finish_job(
            &job.id,
            JobStatus::Failed,
            Some(format!("Não foi possível criar a pasta de destino: {err}")),
        );
        return;
    }

    let client = match reqwest::Client::builder()
        .user_agent(BROWSER_UA)
        .timeout(Duration::from_secs(45))
        .build()
    {
        Ok(c) => c,
        Err(err) => {
            queue.finish_job(
                &job.id,
                JobStatus::Failed,
                Some(format!("Erro ao iniciar cliente HTTP: {err}")),
            );
            return;
        }
    };

    let mut req = client.get(&job.image_url);
    for (key, value) in &job.http_headers {
        if matches!(
            key.to_ascii_lowercase().as_str(),
            "referer" | "origin" | "user-agent" | "accept"
        ) {
            req = req.header(key, value);
        }
    }

    let mut resp = match req.send().await {
        Ok(r) => match r.error_for_status() {
            Ok(ok) => ok,
            Err(err) => {
                queue.finish_job(
                    &job.id,
                    JobStatus::Failed,
                    Some(format!("Erro HTTP ao baixar imagem: {err}")),
                );
                return;
            }
        },
        Err(err) => {
            queue.finish_job(
                &job.id,
                JobStatus::Failed,
                Some(format!("Falha de rede ao baixar imagem: {err}")),
            );
            return;
        }
    };

    let total_bytes = resp.content_length();
    let mut downloaded: u64 = 0;
    let mut bytes = Vec::with_capacity(total_bytes.unwrap_or(0) as usize);
    let max_dl_progress = if optimize { 65.0_f32 } else { 98.0_f32 };

    loop {
        if queue.is_cancelled(&job.id) {
            queue.finish_job(&job.id, JobStatus::Cancelled, None);
            return;
        }
        match resp.chunk().await {
            Ok(Some(chunk)) => {
                bytes.extend_from_slice(&chunk);
                downloaded += chunk.len() as u64;
                if let Some(total) = total_bytes.filter(|t| *t > 0) {
                    let pct = ((downloaded as f32 / total as f32) * max_dl_progress)
                        .clamp(1.0, max_dl_progress);
                    queue.update_progress(&job.id, pct, None);
                }
            }
            Ok(None) => break,
            Err(err) => {
                queue.finish_job(
                    &job.id,
                    JobStatus::Failed,
                    Some(format!("Erro ao ler imagem da rede: {err}")),
                );
                return;
            }
        }
    }

    if queue.is_cancelled(&job.id) {
        queue.finish_job(&job.id, JobStatus::Cancelled, None);
        return;
    }

    let stem = sanitize_image_stem(&job.filename);
    let source_ext = if job.extension.trim().is_empty() {
        "jpg".to_string()
    } else {
        job.extension.trim_start_matches('.').to_ascii_lowercase()
    };

    if !optimize {
        let final_path = unique_output_path(&output_dir, &stem, &source_ext);
        if let Err(err) = fs::write(&final_path, &bytes) {
            queue.finish_job(
                &job.id,
                JobStatus::Failed,
                Some(format!("Erro ao salvar imagem: {err}")),
            );
            return;
        }
        let final_str = final_path.to_string_lossy().into_owned();
        queue.update_job(&job.id, |item| {
            item.output_path = Some(final_str);
        });
        queue.finish_job(&job.id, JobStatus::Completed, None);
        return;
    }

    let tmp_path = output_dir.join(format!(".mediakit-tmp-{}.{source_ext}", Uuid::new_v4()));
    if let Err(err) = fs::write(&tmp_path, &bytes) {
        queue.finish_job(
            &job.id,
            JobStatus::Failed,
            Some(format!("Erro ao gravar arquivo temporário: {err}")),
        );
        return;
    }
    let _tmp_guard = TempFileGuard(tmp_path.clone());

    queue.update_progress(&job.id, 80.0, None);
    queue.set_status(&job.id, JobStatus::Finalizing);

    let encode_opts = build_encode_options(&job.optimization);
    let target_fmt = image_format_from(&encode_opts.preset_id, encode_opts.image_format.as_deref());
    let final_ext = match target_fmt {
        "jpeg" => "jpg",
        other => other,
    };
    let final_path = unique_output_path(&output_dir, &stem, final_ext);
    let final_str = final_path.to_string_lossy().into_owned();

    let mut args = vec![
        "-y".to_string(),
        "-i".to_string(),
        tmp_path.to_string_lossy().into_owned(),
    ];
    append_image(&mut args, &encode_opts);
    args.push(final_str.clone());

    let (mut rx, child) = match spawn_sidecar(&app, "ffmpeg", args) {
        Ok(pair) => pair,
        Err(err) => {
            queue.finish_job(&job.id, JobStatus::Failed, Some(err.to_string()));
            return;
        }
    };
    queue.store_child(&job.id, child);

    let job_id = job.id.clone();
    let queue_for_cancel = Arc::clone(&queue);
    let queue_for_kill = Arc::clone(&queue);
    let job_id_kill = job.id.clone();

    let outcome = stream_lines(
        &mut rx,
        true,
        true,
        move || queue_for_cancel.is_cancelled(&job_id),
        move || queue_for_kill.kill_child(&job_id_kill),
        |_src, _line| {},
    )
    .await;

    match outcome {
        Ok(out) if out.cancelled || queue.is_cancelled(&job.id) => {
            let _ = fs::remove_file(&final_path);
            queue.finish_job(&job.id, JobStatus::Cancelled, None);
        }
        Ok(out) if out.exit_code == Some(0) && final_path.exists() => {
            queue.update_job(&job.id, |item| {
                item.output_path = Some(final_str);
            });
            queue.finish_job(&job.id, JobStatus::Completed, None);
        }
        Ok(out) => {
            let _ = fs::remove_file(&final_path);
            let detail = out
                .tail
                .last()
                .cloned()
                .unwrap_or_else(|| "Falha ao comprimir imagem com FFmpeg.".to_string());
            queue.finish_job(&job.id, JobStatus::Failed, Some(detail));
        }
        Err(err) => {
            let _ = fs::remove_file(&final_path);
            queue.finish_job(&job.id, JobStatus::Failed, Some(err.to_string()));
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::time::{SystemTime, UNIX_EPOCH};

    #[test]
    fn sanitize_image_stem_removes_forbidden_chars_and_falls_back() {
        assert_eq!(sanitize_image_stem("post: 01/02*test?"), "post_ 01_02_test");
        assert_eq!(sanitize_image_stem("   ...   "), "imagem");
        assert_eq!(sanitize_image_stem("<>:\"/\\|?*"), "imagem");
    }

    #[test]
    fn unique_output_path_avoids_collisions() {
        let nanos = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .unwrap()
            .as_nanos();
        let dir = std::env::temp_dir().join(format!("mediakit_gallery_dl_{nanos}"));
        fs::create_dir_all(&dir).unwrap();

        let p1 = unique_output_path(&dir, "foto", "webp");
        assert_eq!(p1.file_name().unwrap().to_str().unwrap(), "foto.webp");
        fs::write(&p1, b"1").unwrap();

        let p2 = unique_output_path(&dir, "foto", "webp");
        assert_eq!(p2.file_name().unwrap().to_str().unwrap(), "foto (2).webp");

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn build_encode_options_maps_optimization_fields() {
        let opt = ImageDownloadOptimization {
            mode: "optimize".to_string(),
            preset_id: Some("img_compress_web".to_string()),
            image_format: Some("webp".to_string()),
            quality: Some(75),
            resolution: Some("1280".to_string()),
        };
        let enc = build_encode_options(&opt);
        assert_eq!(enc.preset_id, "img_compress_web");
        assert_eq!(enc.image_format.as_deref(), Some("webp"));
        assert_eq!(enc.quality, Some(75));
        assert_eq!(enc.resolution.as_deref(), Some("1280"));
        assert_eq!(enc.use_gpu, Some(false));
    }
}

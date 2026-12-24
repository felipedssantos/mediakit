use std::path::Path;
use std::sync::Arc;

use serde_json::Value;
use tauri::{AppHandle, Manager};

use crate::progress::{
    is_ytdlp_postprocess_line, overall_ytdlp_progress, parse_ytdlp_destination,
    parse_ytdlp_progress, parse_ytdlp_speed,
};
use crate::queue::JobQueue;
use crate::sidecar::{resolve_sidecar_path, run_output, spawn_sidecar, stream_lines};
use crate::types::{JobStatus, YoutubeDownloadJob};
use crate::youtube::cookies::CookieCache;
use crate::youtube::{extract_dubbing_audio_choices, parse_quality_height};
use crate::youtube::probe::humanize_ytdlp_error;

/// Executes a `yt-dlp` download job, streaming progress, post-processing state, and cancellation.
pub async fn run_download(
    app: AppHandle,
    queue: Arc<JobQueue<YoutubeDownloadJob>>,
    job: YoutubeDownloadJob,
) {
    if queue.is_cancelled(&job.id) {
        queue.finish_job(&job.id, JobStatus::Cancelled, None);
        return;
    }

    let ffmpeg = resolve_sidecar_path(&app, "ffmpeg");
    let stem = sanitize_filename(&job.title);
    let ext = if job.options.mode == "audio" {
        job.options.audio_format.as_str()
    } else {
        "mp4"
    };
    let output_template = Path::new(&job.output_dir)
        .join(format!("{stem}.%(ext)s"))
        .to_string_lossy()
        .into_owned();
    let expected_path = Path::new(&job.output_dir)
        .join(format!("{stem}.{ext}"))
        .to_string_lossy()
        .into_owned();

    let mut args = vec![
        "--no-warnings".into(),
        "--no-playlist".into(),
        "--newline".into(),
        "--progress".into(),
        #[cfg(windows)]
        "--windows-filenames".into(),
        "--no-mtime".into(),
        "--retries".into(),
        "3".into(),
        "--concurrent-fragments".into(),
        "4".into(),
        "--ffmpeg-location".into(),
        ffmpeg.to_string_lossy().into_owned(),
        "-o".into(),
        output_template,
    ];

    let explicit_cookies = job
        .options
        .cookies_path
        .as_deref()
        .map(str::trim)
        .filter(|p| !p.is_empty());
    let preferred_browser = if explicit_cookies.is_some() {
        None
    } else {
        app.state::<CookieCache>().preferred()
    };
    let dubbing_audio_ids = if job.options.mode == "video"
        && job.options.all_audio_tracks
        && is_youtube_url(&job.url)
    {
        probe_dubbing_audio_ids(
            &app,
            job.url.trim(),
            preferred_browser.as_deref(),
            explicit_cookies,
            job.options.selected_audio_languages.as_deref(),
        )
        .await
    } else {
        Vec::new()
    };

    let mut expected_parts: u32 = if job.options.mode == "audio" { 1 } else { 2 };

    if job.options.mode == "audio" {
        args.extend([
            "-x".into(),
            "--audio-format".into(),
            job.options.audio_format.clone(),
            "--audio-quality".into(),
            "0".into(),
        ]);
    } else if !dubbing_audio_ids.is_empty() {
        expected_parts = 1 + dubbing_audio_ids.len() as u32;
        if dubbing_audio_ids.len() >= 2 {
            args.push("--audio-multistreams".into());
        }
        args.extend([
            "-f".into(),
            multi_audio_format_selector(&job.options.quality, &dubbing_audio_ids),
            "-S".into(),
            "res,ext:mp4:m4a".into(),
            "--merge-output-format".into(),
            "mp4".into(),
        ]);
    } else {
        args.extend([
            "-f".into(),
            format_selector(&job.options.quality),
            "-S".into(),
            "res,ext:mp4:m4a".into(),
            "--merge-output-format".into(),
            "mp4".into(),
        ]);
    }

    if let Some(cookies_path) = explicit_cookies {
        args.push("--cookies".into());
        args.push(cookies_path.to_string());
    } else if let Some(browser) = preferred_browser {
        args.push("--cookies-from-browser".into());
        args.push(browser);
    }

    args.push("--".into());
    args.push(job.url.trim().to_string());

    let (mut rx, child) = match spawn_sidecar(&app, "yt-dlp", args) {
        Ok(pair) => pair,
        Err(err) => {
            queue.finish_job(&job.id, JobStatus::Failed, Some(err.to_string()));
            return;
        }
    };

    queue.store_child(&job.id, child);

    let mut last_speed: Option<String> = None;
    let mut last_progress: f32 = 0.0;
    let mut output_path = expected_path.clone();
    let mut part: u32 = 0;
    let mut finalizing = false;

    let outcome = match stream_lines(
        &mut rx,
        true,
        true,
        || queue.is_cancelled(&job.id),
        || queue.kill_child(&job.id),
        |_source, line| {
            if let Some(path) = parse_ytdlp_destination(line) {
                output_path = path;
                part = part.saturating_add(1);
            }
            if is_ytdlp_postprocess_line(line) {
                last_progress = last_progress.max(99.5);
                last_speed = None;
                if !finalizing {
                    finalizing = true;
                    queue.set_status(&job.id, JobStatus::Finalizing);
                }
                queue.update_progress(&job.id, last_progress, None);
            }
            if let Some(speed) = parse_ytdlp_speed(line) {
                last_speed = Some(speed);
            }
            if let Some(part_progress) = parse_ytdlp_progress(line) {
                let overall = overall_ytdlp_progress(part, expected_parts, part_progress);
                if overall + 0.2 >= last_progress {
                    last_progress = overall;
                    queue.update_progress(&job.id, overall, last_speed.clone());
                }
            }
        },
    )
    .await
    {
        Ok(outcome) => outcome,
        Err(err) => {
            queue.finish_job(&job.id, JobStatus::Failed, Some(err.to_string()));
            return;
        }
    };

    queue.take_child(&job.id);

    if outcome.cancelled || queue.is_cancelled(&job.id) {
        queue.finish_job(&job.id, JobStatus::Cancelled, None);
        return;
    }

    let file_ready = Path::new(&output_path).is_file() || Path::new(&expected_path).is_file();
    let resolved_path = if Path::new(&output_path).is_file() {
        output_path
    } else {
        expected_path
    };

    if outcome.exit_code.unwrap_or(0) == 0 || file_ready {
        queue.update_job(&job.id, |item| item.output_path = Some(resolved_path));
        queue.update_progress(&job.id, 100.0, last_speed);
        queue.finish_job(&job.id, JobStatus::Completed, None);
    } else {
        let detail = outcome.tail.join("\n");
        queue.finish_job(
            &job.id,
            JobStatus::Failed,
            Some(humanize_ytdlp_error(&detail)),
        );
    }
}

fn is_youtube_url(url: &str) -> bool {
    let Some(after_scheme) = url
        .trim()
        .strip_prefix("https://")
        .or_else(|| url.trim().strip_prefix("http://"))
    else {
        return false;
    };
    let host_port = after_scheme.split(['/', '?', '#']).next().unwrap_or("");
    let host = host_port
        .rsplit('@')
        .next()
        .unwrap_or("")
        .split(':')
        .next()
        .unwrap_or("")
        .to_ascii_lowercase();
    matches!(
        host.as_str(),
        "youtube.com" | "youtu.be" | "youtube-nocookie.com"
    ) || host.ends_with(".youtube.com")
        || host.ends_with(".youtu.be")
        || host.ends_with(".youtube-nocookie.com")
}

async fn probe_dubbing_audio_ids(
    app: &AppHandle,
    url: &str,
    browser: Option<&str>,
    cookies_path: Option<&str>,
    selected_languages: Option<&[String]>,
) -> Vec<String> {
    let mut args = vec![
        "-J".into(),
        "--no-warnings".into(),
        "--no-playlist".into(),
        "--skip-download".into(),
    ];
    if let Some(path) = cookies_path {
        args.push("--cookies".into());
        args.push(path.to_string());
    } else if let Some(name) = browser {
        args.push("--cookies-from-browser".into());
        args.push(name.to_string());
    }
    args.push("--".into());
    args.push(url.to_string());

    let Ok(output) = run_output(app, "yt-dlp", &args).await else {
        return Vec::new();
    };
    if !output.status.success() {
        return Vec::new();
    }
    let Ok(json) = serde_json::from_slice::<Value>(&output.stdout) else {
        return Vec::new();
    };
    let Some(formats) = json.get("formats").and_then(Value::as_array) else {
        return Vec::new();
    };
    select_dubbing_audio_format_ids(formats, selected_languages)
}

fn select_dubbing_audio_format_ids(
    formats: &[Value],
    selected_languages: Option<&[String]>,
) -> Vec<String> {
    let choices = extract_dubbing_audio_choices(formats);
    match selected_languages {
        Some(langs) if !langs.is_empty() => choices
            .into_iter()
            .filter(|choice| {
                langs
                    .iter()
                    .any(|lang| lang.eq_ignore_ascii_case(&choice.track.language))
            })
            .map(|choice| choice.format_id)
            .collect(),
        _ => choices.into_iter().map(|choice| choice.format_id).collect(),
    }
}

fn multi_audio_format_selector(quality: &str, audio_ids: &[String]) -> String {
    let audio_chain = audio_ids.join("+");
    match parse_quality_height(quality) {
        Some(h) => format!("bv*[height<={h}]+{audio_chain}/b[height<={h}]/b"),
        None => format!("bv*+{audio_chain}/b"),
    }
}

fn format_selector(quality: &str) -> String {
    // Let `-S res,ext:mp4:m4a` pick the requested resolution first and only
    // prefer MP4/M4A as a tie-breaker; filtering `[ext=mp4]` in the first
    // branch silently downgrades VP9/AV1 4K/2.5K videos to 1080p H.264.
    match parse_quality_height(quality) {
        Some(h) => format!("bv*[height<={h}]+ba/b[height<={h}]/b"),
        None => "bv*+ba/b".into(),
    }
}

fn sanitize_filename(name: &str) -> String {
    let cleaned: String = name
        .chars()
        .map(|ch| match ch {
            '<' | '>' | ':' | '"' | '/' | '\\' | '|' | '?' | '*' => '_',
            c if c.is_control() => '_',
            c => c,
        })
        .collect();
    let trimmed = cleaned.trim().trim_matches('.');
    if trimmed.is_empty() {
        "video".into()
    } else {
        trimmed.chars().take(80).collect()
    }
}

#[cfg(test)]
mod tests {
    use serde_json::json;

    use super::{
        format_selector, is_youtube_url, multi_audio_format_selector, sanitize_filename,
        select_dubbing_audio_format_ids,
    };

    #[test]
    fn sanitizes_windows_name() {
        assert_eq!(sanitize_filename("a:b/c?"), "a_b_c_");
    }

    #[test]
    fn detects_youtube_urls() {
        assert!(is_youtube_url("https://www.youtube.com/watch?v=abc"));
        assert!(is_youtube_url("https://youtu.be/abc"));
        assert!(is_youtube_url("https://music.youtube.com/watch?v=abc"));
        assert!(!is_youtube_url("https://vimeo.com/123"));
        assert!(!is_youtube_url("https://notyoutube.com/watch?v=abc"));
    }

    #[test]
    fn selects_best_audio_per_language_when_dubbed() {
        let formats = vec![
            json!({"format_id": "137", "vcodec": "avc1", "acodec": "none", "ext": "mp4"}),
            json!({"format_id": "251-0", "vcodec": "none", "acodec": "opus", "ext": "webm", "language": "pt", "abr": 140.0}),
            json!({"format_id": "140-0", "vcodec": "none", "acodec": "mp4a", "ext": "m4a", "language": "pt", "abr": 128.0}),
            json!({"format_id": "140-1-drc", "vcodec": "none", "acodec": "mp4a", "ext": "m4a", "language": "en", "abr": 128.0, "format_note": "English original, DRC"}),
            json!({"format_id": "140-1", "vcodec": "none", "acodec": "mp4a", "ext": "m4a", "language": "en", "abr": 128.0, "format_note": "English original"}),
        ];
        assert_eq!(
            select_dubbing_audio_format_ids(&formats, None),
            vec!["140-1", "140-0"]
        );
        assert_eq!(
            select_dubbing_audio_format_ids(&formats, Some(&["pt".to_string()])),
            vec!["140-0"]
        );
    }

    #[test]
    fn returns_empty_when_only_one_audio_language() {
        let formats = vec![
            json!({"format_id": "140", "vcodec": "none", "acodec": "mp4a", "ext": "m4a", "language": "en", "abr": 128.0}),
            json!({"format_id": "251", "vcodec": "none", "acodec": "opus", "ext": "webm", "language": "en", "abr": 160.0}),
        ];
        assert!(select_dubbing_audio_format_ids(&formats, None).is_empty());
    }

    #[test]
    fn builds_multi_audio_selector() {
        let ids = vec!["140-1".to_string(), "140-0".to_string()];
        assert_eq!(
            multi_audio_format_selector("1080p", &ids),
            "bv*[height<=1080]+140-1+140-0/b[height<=1080]/b"
        );
        assert_eq!(
            multi_audio_format_selector("2160p", &ids),
            "bv*[height<=2160]+140-1+140-0/b[height<=2160]/b"
        );
    }

    #[test]
    fn builds_dynamic_format_selector() {
        assert_eq!(
            format_selector("1440p"),
            "bv*[height<=1440]+ba/b[height<=1440]/b"
        );
        assert_eq!(format_selector("best"), "bv*+ba/b");
    }
}

use std::sync::Arc;

use tauri::AppHandle;
use uuid::Uuid;

use crate::error::{AppError, AppResult};
use crate::queue::{now_secs, BoxedJobFuture, JobQueue, QueueConfig, QueueItem};
use crate::types::{AddYoutubeDownloadRequest, JobStatus, YoutubeDownloadJob};
use crate::youtube::download::run_download;

fn spawn_download(
    app: AppHandle,
    queue: Arc<JobQueue<YoutubeDownloadJob>>,
    job: YoutubeDownloadJob,
) -> BoxedJobFuture {
    Box::pin(run_download(app, queue, job))
}

impl QueueItem for YoutubeDownloadJob {
    fn id(&self) -> &str {
        &self.id
    }

    fn status(&self) -> &JobStatus {
        &self.status
    }

    fn status_mut(&mut self) -> &mut JobStatus {
        &mut self.status
    }

    fn created_at(&self) -> u64 {
        self.created_at
    }

    fn set_progress(&mut self, progress: f32, speed: Option<String>) {
        self.progress = progress;
        self.speed = speed;
    }

    fn set_error(&mut self, error: Option<String>) {
        self.error = error;
    }

    fn reset_for_retry(&mut self) {
        self.progress = 0.0;
        self.speed = None;
        self.error = None;
    }

    fn on_completed(&mut self) {
        self.progress = 100.0;
        self.speed = None;
    }
}

pub struct YoutubeManager {
    queue: Arc<JobQueue<YoutubeDownloadJob>>,
}

impl YoutubeManager {
    pub fn new(app: AppHandle) -> Arc<Self> {
        let queue = JobQueue::new(
            app,
            1,
            QueueConfig {
                progress_event: "yt-job-progress",
                changed_event: "yt-jobs-changed",
                not_found_message: "Download não encontrado",
                retry_invalid_message: "Só é possível repetir downloads falhos ou cancelados",
            },
            spawn_download,
        );
        Arc::new(Self { queue })
    }

    pub fn list_jobs(&self) -> Vec<YoutubeDownloadJob> {
        self.queue.list_jobs()
    }

    pub fn add_job(&self, request: AddYoutubeDownloadRequest) -> AppResult<YoutubeDownloadJob> {
        let url = crate::youtube::validate_media_url(&request.url)?.to_string();
        if request.output_dir.trim().is_empty() {
            return Err(AppError::validation(
                "Escolha uma pasta para salvar o arquivo",
            ));
        }
        validate_download_options(&request.options)?;

        let job = YoutubeDownloadJob {
            id: Uuid::new_v4().to_string(),
            url,
            title: if request.title.trim().is_empty() {
                "Vídeo".into()
            } else {
                request.title
            },
            output_dir: request.output_dir,
            output_path: None,
            options: request.options,
            status: JobStatus::Queued,
            progress: 0.0,
            speed: None,
            error: None,
            created_at: now_secs(),
        };
        self.queue.enqueue(vec![job.clone()]);
        Ok(job)
    }

    pub fn cancel_job(&self, id: &str) -> AppResult<YoutubeDownloadJob> {
        self.queue.cancel_job(id)
    }

    pub fn retry_job(&self, id: &str) -> AppResult<YoutubeDownloadJob> {
        self.queue.retry_job(id)
    }

    pub fn remove_job(&self, id: &str) -> AppResult<()> {
        self.queue.remove_job(id)
    }
}

fn validate_download_options(options: &crate::types::YoutubeDownloadOptions) -> AppResult<()> {
    if !matches!(options.mode.as_str(), "video" | "audio") {
        return Err(AppError::validation("Modo de download inválido"));
    }
    let quality = options.quality.as_str();
    if quality != "best" && crate::youtube::parse_quality_height(quality).is_none() {
        return Err(AppError::validation("Qualidade de vídeo inválida"));
    }
    if !matches!(options.audio_format.as_str(), "m4a" | "mp3") {
        return Err(AppError::validation("Formato de áudio inválido"));
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::validate_download_options;
    use crate::types::YoutubeDownloadOptions;
    use crate::youtube::validate_media_url;

    #[test]
    fn validates_media_urls() {
        assert_eq!(
            validate_media_url("  https://youtu.be/abc  ").unwrap(),
            "https://youtu.be/abc"
        );
        assert!(validate_media_url("--exec calc").is_err());
        assert!(validate_media_url("file:///C:/test.mp4").is_err());
        assert!(validate_media_url("   ").is_err());
    }

    #[test]
    fn validates_download_options_whitelist() {
        let ok = YoutubeDownloadOptions {
            mode: "video".into(),
            quality: "1080p".into(),
            audio_format: "m4a".into(),
            all_audio_tracks: true,
            selected_audio_languages: Some(vec!["en".into(), "pt".into()]),
            cookies_path: None,
        };
        assert!(validate_download_options(&ok).is_ok());

        let bad = YoutubeDownloadOptions {
            mode: "video".into(),
            quality: "1080p".into(),
            audio_format: "--exec".into(),
            all_audio_tracks: false,
            selected_audio_languages: None,
            cookies_path: None,
        };
        assert!(validate_download_options(&bad).is_err());

        for valid_quality in ["best", "2160p", "1440p", "1080p", "360p"] {
            let opts = YoutubeDownloadOptions {
                quality: valid_quality.into(),
                ..ok.clone()
            };
            assert!(
                validate_download_options(&opts).is_ok(),
                "expected quality {valid_quality} to be valid"
            );
        }

        for invalid_quality in ["0p", "4k", "--exec", "", "20000p", "+1080p"] {
            let opts = YoutubeDownloadOptions {
                quality: invalid_quality.into(),
                ..ok.clone()
            };
            assert!(
                validate_download_options(&opts).is_err(),
                "expected quality {invalid_quality} to be invalid"
            );
        }
    }
}

pub mod download;
pub mod probe;

use std::sync::Arc;

use tauri::AppHandle;
use uuid::Uuid;

use crate::error::{AppError, AppResult};
use crate::gallery::download::run_download;
use crate::queue::{now_secs, BoxedJobFuture, JobQueue, QueueConfig, QueueItem};
use crate::types::{AddImageDownloadRequest, ImageDownloadJob, JobStatus};

/// Validates that a user-supplied gallery or image URL uses HTTP(S) and cannot act as a CLI flag.
pub fn validate_gallery_url(raw: &str) -> AppResult<&str> {
    let trimmed = raw.trim();
    if trimmed.is_empty() {
        return Err(AppError::validation("Informe o link da página ou post."));
    }
    if trimmed.starts_with('-') {
        return Err(AppError::validation("URL inválida."));
    }
    if trimmed.chars().any(char::is_whitespace) {
        return Err(AppError::validation("A URL não pode conter espaços."));
    }
    if !(trimmed.starts_with("http://") || trimmed.starts_with("https://")) {
        return Err(AppError::validation(
            "A URL deve começar com http:// ou https://.",
        ));
    }
    Ok(trimmed)
}

fn spawn_download(
    app: AppHandle,
    queue: Arc<JobQueue<ImageDownloadJob>>,
    job: ImageDownloadJob,
) -> BoxedJobFuture {
    Box::pin(run_download(app, queue, job))
}

impl QueueItem for ImageDownloadJob {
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

pub struct GalleryManager {
    queue: Arc<JobQueue<ImageDownloadJob>>,
}

impl GalleryManager {
    pub fn new(app: AppHandle) -> Arc<Self> {
        let queue = JobQueue::new(
            app,
            2,
            QueueConfig {
                progress_event: "img-dl-progress",
                changed_event: "img-dl-jobs-changed",
                not_found_message: "Download de imagem não encontrado",
                retry_invalid_message: "Só é possível repetir downloads falhos ou cancelados",
            },
            spawn_download,
        );
        Arc::new(Self { queue })
    }

    pub fn list_jobs(&self) -> Vec<ImageDownloadJob> {
        self.queue.list_jobs()
    }

    pub fn add_jobs(
        &self,
        items: Vec<AddImageDownloadRequest>,
    ) -> AppResult<Vec<ImageDownloadJob>> {
        if items.is_empty() {
            return Err(AppError::validation(
                "Selecione pelo menos uma imagem para baixar.",
            ));
        }

        let mut jobs = Vec::with_capacity(items.len());
        for req in items {
            let image_url = validate_gallery_url(&req.image_url)?.to_string();
            if req.output_dir.trim().is_empty() {
                return Err(AppError::validation(
                    "Escolha uma pasta para salvar as imagens.",
                ));
            }
            if req.optimization.mode != "original" && req.optimization.mode != "optimize" {
                return Err(AppError::validation("Modo de otimização inválido."));
            }

            jobs.push(ImageDownloadJob {
                id: Uuid::new_v4().to_string(),
                image_url,
                page_url: req.page_url,
                filename: if req.filename.trim().is_empty() {
                    "imagem".to_string()
                } else {
                    req.filename
                },
                extension: if req.extension.trim().is_empty() {
                    "jpg".to_string()
                } else {
                    req.extension
                },
                http_headers: req.http_headers,
                output_dir: req.output_dir,
                output_path: None,
                optimization: req.optimization,
                status: JobStatus::Queued,
                progress: 0.0,
                speed: None,
                error: None,
                created_at: now_secs(),
            });
        }

        self.queue.enqueue(jobs.clone());
        Ok(jobs)
    }

    pub fn cancel_job(&self, id: &str) -> AppResult<ImageDownloadJob> {
        self.queue.cancel_job(id)
    }

    pub fn retry_job(&self, id: &str) -> AppResult<ImageDownloadJob> {
        self.queue.retry_job(id)
    }
}

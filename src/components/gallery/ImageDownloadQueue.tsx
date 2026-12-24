import { useT } from "../../hooks/useLocale";
import { translateBackendError } from "../../i18n/backendErrors";
import { getBoardStatus } from "../../lib/boardStatus";
import type { ImageDownloadJob } from "../../types/gallery";
import { JobCardBase } from "../JobCardBase";
import { JobQueueList } from "../JobQueueList";

interface ImageDownloadQueueProps {
  jobs: ImageDownloadJob[];
  onCancel: (id: string) => void;
  onRetry: (id: string) => void;
}

export function ImageDownloadQueue({
  jobs,
  onCancel,
  onRetry,
}: ImageDownloadQueueProps) {
  const t = useT();

  return (
    <JobQueueList
      jobs={jobs}
      fill
      emptyDetail={t.imageDownload.queueEmpty}
      renderItem={(job, line) => {
        const statusLabel =
          job.status === "running"
            ? t.imageDownload.cardDownloading
            : job.status === "finalizing"
              ? t.imageDownload.cardFinalizing
              : getBoardStatus(job.status, t).label;

        const detail =
          job.optimization.mode === "original"
            ? t.imageDownload.cardOriginalDetail(job.extension)
            : t.imageDownload.cardOptimizedDetail(
                job.optimization.image_format ?? "webp",
                job.optimization.resolution ?? "original",
              );

        return (
          <JobCardBase
            key={job.id}
            id={job.id}
            line={line}
            title={job.filename}
            detail={detail}
            jobStatus={job.status}
            statusLabel={statusLabel}
            progress={job.progress}
            speed={job.speed}
            error={job.error ? translateBackendError(job.error, t) : job.error}
            revealTarget={job.output_path ?? job.output_dir}
            onCancel={onCancel}
            onRetry={onRetry}
          />
        );
      }}
    />
  );
}

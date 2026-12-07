import { invoke } from "@tauri-apps/api/core";
import { listen, type UnlistenFn } from "@tauri-apps/api/event";

import type {
  AddImageDownloadRequest,
  GalleryProbeResult,
  ImageDownloadJob,
} from "../../types/gallery";

export async function probeGalleryUrl(
  url: string,
  cookiesPath?: string | null,
): Promise<GalleryProbeResult> {
  return invoke("probe_gallery_url", {
    url,
    cookiesPath: cookiesPath || null,
  });
}

export async function addImageDownloads(
  items: AddImageDownloadRequest[],
): Promise<ImageDownloadJob[]> {
  return invoke("add_image_downloads", { items });
}

export async function cancelImageDownload(
  id: string,
): Promise<ImageDownloadJob> {
  return invoke("cancel_image_download", { id });
}

export async function retryImageDownload(
  id: string,
): Promise<ImageDownloadJob> {
  return invoke("retry_image_download", { id });
}

export async function getImageDownloads(): Promise<ImageDownloadJob[]> {
  return invoke("get_image_downloads");
}

export async function proxyImagePreview(
  url: string,
  headers?: Record<string, string>,
): Promise<string> {
  return invoke("proxy_image_preview", { url, headers });
}

export function onGalleryJobsChanged(
  handler: (jobs: ImageDownloadJob[]) => void,
): Promise<UnlistenFn> {
  return listen<ImageDownloadJob[]>("img-dl-jobs-changed", (event) =>
    handler(event.payload),
  );
}

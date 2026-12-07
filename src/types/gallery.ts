import type { JobStatus } from "./job";

export interface GalleryImageItem {
  id: string;
  url: string;
  thumbnail_url: string | null;
  filename: string;
  extension: string;
  width: number | null;
  height: number | null;
  http_headers: Record<string, string>;
}

export interface GalleryProbeResult {
  source: string;
  title: string;
  author: string | null;
  url: string;
  images: GalleryImageItem[];
  skipped_videos: number;
}

export interface ImageDownloadOptimization {
  mode: "original" | "optimize";
  preset_id?: string | null;
  image_format?: string | null;
  quality?: number | null;
  resolution?: string | null;
}

export interface ImageDownloadJob {
  id: string;
  image_url: string;
  page_url: string;
  filename: string;
  extension: string;
  http_headers: Record<string, string>;
  output_dir: string;
  output_path: string | null;
  optimization: ImageDownloadOptimization;
  status: JobStatus;
  progress: number;
  speed: string | null;
  error: string | null;
  created_at: number;
}

export interface AddImageDownloadRequest {
  image_url: string;
  page_url: string;
  filename: string;
  extension: string;
  http_headers: Record<string, string>;
  output_dir: string;
  optimization: ImageDownloadOptimization;
}

import type { JobStatus } from "./job";

export interface YoutubeAudioTrack {
  language: string;
  label: string;
  is_original: boolean;
}

export interface YoutubeVideo {
  id: string;
  title: string;
  channel: string;
  duration: number;
  thumbnail: string | null;
  url: string;
  source: string | null;
  audio_tracks?: YoutubeAudioTrack[];
  available_heights?: number[];
}

export type YoutubeQuality = "best" | `${number}p`;

export interface YoutubeDownloadOptions {
  mode: "video" | "audio";
  quality: YoutubeQuality;
  audio_format: "m4a" | "mp3";
  all_audio_tracks: boolean;
  selected_audio_languages?: string[];
  cookies_path?: string;
}

export interface YoutubeDownloadJob {
  id: string;
  url: string;
  title: string;
  output_dir: string;
  output_path: string | null;
  options: YoutubeDownloadOptions;
  status: JobStatus;
  progress: number;
  speed: string | null;
  error: string | null;
  created_at: number;
}

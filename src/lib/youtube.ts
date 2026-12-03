import type { YoutubeQuality, YoutubeVideo } from "../types/youtube";

/** Splits newline-separated input into unique, non-empty media URLs. */
export function parseYoutubeUrls(raw: string): string[] {
  const seen = new Set<string>();
  const urls: string[] = [];
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    urls.push(trimmed);
  }
  return urls;
}

const FALLBACK_QUALITIES: ReadonlyArray<YoutubeQuality> = [
  "best",
  "1080p",
  "720p",
  "480p",
];

/** Formats a video height in pixels into a human-readable resolution label. */
export function formatResolutionLabel(height: number): string {
  if (height >= 4320) return `8K UHD (${height}p)`;
  if (height === 2160) return "4K UHD (2160p)";
  if (height === 1440) return "2.5k QHD (1440p)";
  if (height === 1080) return "1080p Full HD (FHD)";
  if (height === 720) return "720p (HD)";
  if (height === 480) return "480p (SD)";
  return `${height}p`;
}

/** Collects unique positive video heights across probed videos, sorted descending. */
export function collectAvailableHeights(
  videos: ReadonlyArray<YoutubeVideo | undefined>,
): number[] {
  const heights = new Set<number>();
  for (const video of videos) {
    for (const h of video?.available_heights ?? []) {
      if (Number.isFinite(h) && h > 0) heights.add(h);
    }
  }
  return Array.from(heights).sort((a, b) => b - a);
}

/** Resolves the active quality value against the available heights (or fallback presets). */
export function resolveQualityForHeights(
  current: YoutubeQuality,
  heights: ReadonlyArray<number>,
  fallbackDefault: YoutubeQuality = "best",
): YoutubeQuality {
  if (heights.length === 0) {
    return FALLBACK_QUALITIES.includes(current) ? current : fallbackDefault;
  }
  if (current === "best") return `${heights[0]}p`;

  const parsed = Number.parseInt(current.replace(/p$/, ""), 10);
  if (Number.isFinite(parsed)) {
    if (heights.includes(parsed)) return `${parsed}p`;
    const lowerOrEqual = heights.find((h) => h <= parsed);
    if (lowerOrEqual !== undefined) return `${lowerOrEqual}p`;
    return `${heights[heights.length - 1]}p`;
  }
  return `${heights[0]}p`;
}

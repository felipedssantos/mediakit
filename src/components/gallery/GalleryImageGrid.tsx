import { Check, ImageOff } from "lucide-react";
import { useState } from "react";

import { useT } from "../../hooks/useLocale";
import { proxyImagePreview } from "../../lib/api/gallery";
import type { GalleryImageItem, GalleryProbeResult } from "../../types/gallery";

interface GalleryImageCardProps {
  item: GalleryImageItem;
  selected: boolean;
  onToggle: (id: string) => void;
}

function GalleryImageCard({
  item,
  selected,
  onToggle,
}: GalleryImageCardProps) {
  const [src, setSrc] = useState<string | null>(item.thumbnail_url ?? item.url);
  const [proxied, setProxied] = useState(false);

  async function handleImageError() {
    if (proxied) {
      setSrc(null);
      return;
    }
    setProxied(true);
    try {
      const dataUrl = await proxyImagePreview(item.url, item.http_headers);
      setSrc(dataUrl);
    } catch {
      setSrc(null);
    }
  }

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onToggle(item.id)}
      className={`group relative overflow-hidden rounded-xl border text-left transition ${
        selected
          ? "border-accent bg-accent-soft/40 ring-1 ring-accent/30"
          : "border-line bg-inset hover:border-line-strong"
      }`}
    >
      <div className="relative aspect-square w-full overflow-hidden bg-surface">
        {src ? (
          <img
            src={src}
            alt={item.filename}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => void handleImageError()}
            className="h-full w-full object-cover transition duration-200 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-ink-3">
            <ImageOff size={24} />
          </div>
        )}

        <span
          className={`absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-md border text-[11px] transition ${
            selected
              ? "border-accent bg-accent text-accent-ink"
              : "border-white/40 bg-black/50 text-transparent"
          }`}
        >
          <Check size={12} strokeWidth={3} />
        </span>

        <span className="mono-num absolute bottom-2 left-2 rounded-md bg-black/65 px-1.5 py-0.5 text-[10px] font-semibold text-white uppercase">
          {item.extension}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2 px-2.5 py-2">
        <span className="truncate text-xs font-medium text-ink">
          {item.filename}
        </span>
        {item.width && item.height && (
          <span className="mono-num shrink-0 text-[10px] text-ink-3">
            {item.width}×{item.height}
          </span>
        )}
      </div>
    </button>
  );
}

interface GalleryImageGridProps {
  result: GalleryProbeResult;
  selectedIds: Set<string>;
  onToggle: (id: string) => void;
  onSelectAll: () => void;
  onClear: () => void;
}

export function GalleryImageGrid({
  result,
  selectedIds,
  onToggle,
  onSelectAll,
  onClear,
}: GalleryImageGridProps) {
  const t = useT();

  return (
    <div className="surface-card rounded-2xl p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-ink">
              {t.imageDownload.foundCount(result.images.length)}
            </span>
            {result.author && (
              <span className="rounded-full border border-line bg-inset px-2 py-0.5 text-[11px] text-ink-2">
                @{result.author}
              </span>
            )}
            {result.skipped_videos > 0 && (
              <span className="rounded-full border border-warn/30 bg-warn-soft px-2 py-0.5 text-[11px] text-warn">
                {t.imageDownload.skippedVideos(result.skipped_videos)}
              </span>
            )}
          </div>
          {result.title && (
            <p className="mt-0.5 truncate text-xs text-ink-2">{result.title}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onSelectAll}
            className="ui-btn rounded-lg border border-line-strong bg-elevated px-2.5 py-1 text-xs font-medium text-ink hover:border-accent hover:text-accent"
          >
            {t.imageDownload.selectAll}
          </button>
          <button
            type="button"
            onClick={onClear}
            className="ui-btn rounded-lg border border-line bg-inset px-2.5 py-1 text-xs font-medium text-ink-2 hover:border-line-strong hover:text-ink"
          >
            {t.imageDownload.clearSelection}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {result.images.map((item) => (
          <GalleryImageCard
            key={`${item.id}:${item.url}`}
            item={item}
            selected={selectedIds.has(item.id)}
            onToggle={onToggle}
          />
        ))}
      </div>
    </div>
  );
}

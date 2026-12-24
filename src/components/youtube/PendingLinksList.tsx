import { Check, CheckCircle2, Download, Languages, Loader2, X } from "lucide-react";
import type { CSSProperties } from "react";

import type { PendingYoutube } from "../../hooks/useYoutubeForm";
import { translateBackendError } from "../../i18n/backendErrors";
import { useT } from "../../hooks/useLocale";
import { formatDuration } from "../../lib/presets";
import { StepHeader } from "../StepHeader";

interface PendingLinksListProps {
  items: PendingYoutube[];
  readyCount: number;
  showDubbingSelector: boolean;
  onRemove: (url: string) => void;
  onToggleAudioLanguage: (url: string, language: string) => void;
  onSelectAllAudioTracks: (url: string) => void;
  onSelectOriginalAudioOnly: (url: string) => void;
}

export function PendingLinksList({
  items,
  readyCount,
  showDubbingSelector,
  onRemove,
  onToggleAudioLanguage,
  onSelectAllAudioTracks,
  onSelectOriginalAudioOnly,
}: PendingLinksListProps) {
  const t = useT();
  if (items.length === 0) return null;

  return (
    <div>
      <StepHeader
        step={String(readyCount)}
        title={
          items.length > 1
            ? t.youtube.readyListTitle
            : t.youtube.probeStatusTitle
        }
      />
      <ul className="surface-card divide-y divide-line overflow-hidden rounded-2xl">
        {items.map((item, index) => {
          const tracks = item.video?.audio_tracks ?? [];
          const hasDubs =
            showDubbingSelector && item.status === "ready" && tracks.length >= 2;
          const selectedCount =
            item.selectedAudioLanguages?.length ?? tracks.length;

          return (
            <li
              key={item.url}
              className="ui-enter flex flex-col gap-3 p-3.5"
              style={
                {
                  "--stagger": `${Math.min(index, 5) * 24}ms`,
                } as CSSProperties
              }
            >
              <div className="flex items-start gap-3">
                {item.video?.thumbnail ? (
                  <img
                    src={item.video.thumbnail}
                    alt=""
                    className="h-12 w-20 shrink-0 rounded-lg bg-inset object-cover ring-1 ring-line"
                  />
                ) : (
                  <div
                    className="flex h-12 w-20 shrink-0 items-center justify-center rounded-lg border border-line bg-inset text-ink-3"
                    aria-hidden
                  >
                    {item.status === "probing" ? (
                      <Loader2 size={16} className="animate-spin text-accent" />
                    ) : (
                      <Download size={16} />
                    )}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    {item.status === "probing" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent">
                        {t.youtube.searchingButton}
                      </span>
                    )}
                    {item.status === "error" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-danger-soft px-2 py-0.5 text-[11px] font-medium text-danger">
                        {t.common.errorStamp}
                      </span>
                    )}
                    {item.status === "ready" && item.video && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-ok-soft px-2 py-0.5 text-[11px] font-semibold text-ok">
                        <CheckCircle2 size={11} />
                        {t.youtube.readyBadge}
                      </span>
                    )}
                  </div>
                  {item.video ? (
                    <>
                      <p className="mt-1 truncate text-sm font-semibold text-ink">
                        {item.video.title}
                      </p>
                      <p className="mono-num mt-0.5 truncate text-[11px] text-ink-2">
                        {[
                          item.video.source,
                          item.video.channel,
                          formatDuration(item.video.duration),
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </>
                  ) : item.error ? (
                    <p className="mt-1 text-xs leading-5 text-danger">
                      {translateBackendError(item.error, t)}
                    </p>
                  ) : (
                    <p className="mono-num mt-1 truncate text-xs text-ink-2">
                      {item.url}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onRemove(item.url)}
                  className="ui-control shrink-0 rounded-lg p-1.5 text-ink-3 hover:bg-danger-soft hover:text-danger"
                  aria-label={t.youtube.removeLink}
                >
                  <X size={14} />
                </button>
              </div>

              {hasDubs && (
                <div className="rounded-xl border border-line bg-inset px-3 py-2.5">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Languages size={13} className="text-accent" />
                      <span className="text-[11px] font-semibold tracking-wide text-ink-2 uppercase">
                        {t.youtube.dubbingSelectTracks}
                      </span>
                      <span className="mono-num rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent">
                        {t.youtube.dubbingCountBadge(
                          selectedCount,
                          tracks.length,
                        )}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px]">
                      <button
                        type="button"
                        onClick={() => onSelectAllAudioTracks(item.url)}
                        disabled={item.selectedAudioLanguages == null}
                        className="font-medium text-accent hover:underline disabled:cursor-default disabled:text-ink-3 disabled:no-underline"
                      >
                        {t.youtube.dubbingSelectAll}
                      </button>
                      <span className="text-line-strong" aria-hidden="true">
                        ·
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectOriginalAudioOnly(item.url)}
                        className="font-medium text-ink-2 hover:text-ink"
                      >
                        {t.youtube.dubbingOriginalOnly}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {tracks.map((track) => {
                      const active =
                        item.selectedAudioLanguages == null ||
                        item.selectedAudioLanguages.includes(track.language);
                      return (
                        <button
                          key={track.language}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            onToggleAudioLanguage(item.url, track.language)
                          }
                          className={`ui-control inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs transition-all active:scale-[0.98] ${
                            active
                              ? "border-accent bg-accent-soft font-medium text-accent"
                              : "border-line bg-surface text-ink-2 hover:border-line-strong hover:text-ink"
                          }`}
                        >
                          <span
                            className={`flex h-3.5 w-3.5 items-center justify-center rounded ${
                              active
                                ? "bg-accent text-accent-ink"
                                : "border border-line-strong bg-inset"
                            }`}
                          >
                            {active && <Check size={10} strokeWidth={3} />}
                          </span>
                          <span>{track.label}</span>
                          {track.is_original && (
                            <span className="rounded bg-elevated px-1 py-0.2 text-[10px] font-medium text-ink-2">
                              {t.youtube.dubbingOriginalBadge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

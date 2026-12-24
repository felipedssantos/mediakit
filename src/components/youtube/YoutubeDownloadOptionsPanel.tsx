import { Film, Languages, Music } from "lucide-react";

import { useT } from "../../hooks/useLocale";
import { formatResolutionLabel } from "../../lib/youtube";
import type { YoutubeDownloadOptions } from "../../types/youtube";
import { FieldHint } from "../FieldHint";
import { SelectField } from "../SelectField";
import { StepHeader } from "../StepHeader";
import { OutputDirField } from "../settings/OutputDirField";

interface YoutubeDownloadOptionsPanelProps {
  mode: "video" | "audio";
  quality: YoutubeDownloadOptions["quality"];
  qualityDisabled?: boolean;
  availableHeights: number[];
  audioFormat: YoutubeDownloadOptions["audio_format"];
  allAudioTracks: boolean;
  outputDir: string;
  onModeChange: (mode: "video" | "audio") => void;
  onQualityChange: (quality: YoutubeDownloadOptions["quality"]) => void;
  onAudioFormatChange: (format: YoutubeDownloadOptions["audio_format"]) => void;
  onAllAudioTracksChange: (enabled: boolean) => void;
  onPickFolder: () => void;
}

export function YoutubeDownloadOptionsPanel({
  mode,
  quality,
  qualityDisabled = false,
  availableHeights,
  audioFormat,
  allAudioTracks,
  outputDir,
  onModeChange,
  onQualityChange,
  onAudioFormatChange,
  onAllAudioTracksChange,
  onPickFolder,
}: YoutubeDownloadOptionsPanelProps) {
  const t = useT();
  const modeOptions = [
    {
      id: "video" as const,
      icon: Film,
      label: t.youtube.modeVideo,
      detail: t.youtube.modeVideoDetail,
    },
    {
      id: "audio" as const,
      icon: Music,
      label: t.youtube.modeAudio,
      detail: t.youtube.modeAudioDetail,
    },
  ];

  const qualityOptions: Array<{
    value: YoutubeDownloadOptions["quality"];
    label: string;
  }> =
    availableHeights.length > 0
      ? availableHeights.map((height) => ({
          value: `${height}p` as YoutubeDownloadOptions["quality"],
          label: formatResolutionLabel(height),
        }))
      : [
          { value: "best", label: t.youtube.qualityBest },
          { value: "1080p", label: t.youtube.quality1080 },
          { value: "720p", label: t.youtube.quality720 },
          { value: "480p", label: t.youtube.quality480 },
        ];

  return (
    <div>
      <StepHeader step="2" title={t.youtube.stepMode} />
      <div className="surface-card flex flex-col overflow-hidden rounded-2xl">
        <div className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {modeOptions.map(({ id, icon: Icon, label, detail }) => {
            const active = mode === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => onModeChange(id)}
                className={`ui-control flex items-start gap-3 p-4 text-left ${
                  active ? "bg-accent-soft" : "hover:bg-elevated"
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    active
                      ? "bg-accent text-accent-ink"
                      : "bg-elevated text-ink-2"
                  }`}
                >
                  <Icon size={17} />
                </span>
                <div>
                  <span
                    className={`block text-sm font-semibold ${
                      active ? "text-accent" : "text-ink"
                    }`}
                  >
                    {label}
                  </span>
                  <span className="mt-0.5 block text-xs leading-5 text-ink-2">
                    {detail}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 border-t border-line p-4 sm:grid-cols-2">
          {mode === "video" ? (
            <SelectField<YoutubeDownloadOptions["quality"]>
              label={t.youtube.videoQualityLabel}
              value={quality}
              onChange={onQualityChange}
              hint={t.youtube.videoQualityHint}
              disabled={qualityDisabled}
              options={qualityOptions}
            />
          ) : (
            <SelectField<YoutubeDownloadOptions["audio_format"]>
              label={t.youtube.audioFormatLabel}
              value={audioFormat}
              onChange={onAudioFormatChange}
              hint={t.youtube.audioFormatHint}
              options={[
                { value: "m4a", label: t.youtube.audioM4a },
                { value: "mp3", label: t.youtube.audioMp3 },
              ]}
            />
          )}

          <div>
            <OutputDirField
              value={outputDir}
              placeholder={t.youtube.windowsVideosDir}
              onPick={onPickFolder}
            />
            <FieldHint>{t.youtube.batchDirHint}</FieldHint>
          </div>

          {mode === "video" && (
            <div className="flex items-center justify-between gap-4 rounded-xl border border-line bg-inset px-3.5 py-3 sm:col-span-2">
              <div className="flex min-w-0 items-start gap-2.5">
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    allAudioTracks
                      ? "bg-accent-soft text-accent"
                      : "bg-elevated text-ink-3"
                  }`}
                >
                  <Languages size={15} />
                </span>
                <div className="min-w-0">
                  <span
                    id="youtube-dubbing-label"
                    className="block text-xs font-semibold text-ink"
                  >
                    {t.youtube.dubbingTracksLabel}
                  </span>
                  <span className="mt-0.5 block text-xs leading-4 text-ink-2">
                    {t.youtube.dubbingTracksHint}
                  </span>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={allAudioTracks}
                aria-labelledby="youtube-dubbing-label"
                onClick={() => onAllAudioTracksChange(!allAudioTracks)}
                className={`ui-control relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-inset ${
                  allAudioTracks
                    ? "border-accent bg-accent shadow-[0_0_12px_var(--accent-glow)]"
                    : "border-line-strong bg-elevated"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                    allAudioTracks ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

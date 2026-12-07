import type { GalleryMaxEdge } from "../../hooks/useGalleryForm";
import { useT } from "../../hooks/useLocale";
import {
  IMAGE_PRESETS,
  type ImageFormat,
  type ImagePresetId,
} from "../../lib/imagePresets";
import { SelectField } from "../SelectField";
import { AdvancedOptionsDisclosure } from "../settings/AdvancedOptionsDisclosure";
import { OutputDirField } from "../settings/OutputDirField";
import { QualitySlider } from "../settings/QualitySlider";
import {
  SimpleQualityPicker,
  type QualityTier,
} from "../settings/SimpleQualityPicker";

interface ImageDownloadOptionsPanelProps {
  outputMode: "original" | "optimize";
  presetId: ImagePresetId;
  imageFormat: ImageFormat;
  quality: number;
  maxEdge: GalleryMaxEdge;
  outputDir: string;
  onOutputModeChange: (mode: "original" | "optimize") => void;
  onPresetChange: (presetId: ImagePresetId) => void;
  onFormatChange: (format: ImageFormat) => void;
  onQualityChange: (quality: number) => void;
  onMaxEdgeChange: (size: GalleryMaxEdge) => void;
  onPickOutputDir: () => void;
}

const QUICK_PRESETS: ImagePresetId[] = [
  "img_compress_web",
  "img_compress_quality",
  "img_convert_png",
];

const FORMAT_OPTIONS: { value: ImageFormat; label: string }[] = [
  { value: "webp", label: "WebP" },
  { value: "jpeg", label: "JPEG" },
  { value: "png", label: "PNG" },
];

export function ImageDownloadOptionsPanel({
  outputMode,
  presetId,
  imageFormat,
  quality,
  maxEdge,
  outputDir,
  onOutputModeChange,
  onPresetChange,
  onFormatChange,
  onQualityChange,
  onMaxEdgeChange,
  onPickOutputDir,
}: ImageDownloadOptionsPanelProps) {
  const t = useT();

  const qualityTiers: QualityTier[] = [
    {
      id: "smaller",
      label: t.qualitySimple.smaller,
      hint: t.qualitySimple.smallerHint,
      value: 65,
    },
    {
      id: "balanced",
      label: t.qualitySimple.balanced,
      hint: t.qualitySimple.balancedHint,
      value: 82,
    },
    {
      id: "high",
      label: t.qualitySimple.high,
      hint: t.qualitySimple.highHint,
      value: 93,
    },
  ];

  const activeTierId: QualityTier["id"] =
    quality >= 90 ? "high" : quality >= 75 ? "balanced" : "smaller";

  const qualityHint =
    quality >= 90
      ? t.common.qualityHigh
      : quality >= 75
        ? t.common.qualityBalanced
        : t.common.qualitySmaller;

  const sizeOptions: { value: GalleryMaxEdge; label: string }[] = [
    { value: "original", label: t.imageDownload.sizeOriginal },
    { value: "1920", label: t.imageDownload.size1920 },
    { value: "1280", label: t.imageDownload.size1280 },
    { value: "800", label: t.imageDownload.size800 },
  ];

  return (
    <div className="surface-card flex flex-col gap-4 rounded-2xl p-4">
      <div>
        <span className="block text-xs font-medium text-ink-2">
          {t.imageDownload.modeLabel}
        </span>
        <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {(
            [
              [
                "original",
                t.imageDownload.modeOriginal,
                t.imageDownload.modeOriginalHint,
              ],
              [
                "optimize",
                t.imageDownload.modeOptimize,
                t.imageDownload.modeOptimizeHint,
              ],
            ] as const
          ).map(([mode, title, hint]) => {
            const active = outputMode === mode;
            return (
              <button
                key={mode}
                type="button"
                aria-pressed={active}
                onClick={() => onOutputModeChange(mode)}
                className={`ui-control rounded-xl border p-3 text-left ${
                  active
                    ? "border-accent bg-accent-soft ring-1 ring-accent/25"
                    : "border-line bg-inset hover:border-line-strong hover:bg-elevated"
                }`}
              >
                <span
                  className={`block text-xs font-semibold ${
                    active ? "text-accent" : "text-ink"
                  }`}
                >
                  {title}
                </span>
                <span className="mt-0.5 block text-[11px] leading-4 text-ink-2">
                  {hint}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {outputMode === "optimize" && (
        <div className="flex flex-col gap-4 border-t border-line pt-4">
          <div>
            <span className="block text-xs font-medium text-ink-2">
              {t.imageDownload.presetLabel}
            </span>
            <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {QUICK_PRESETS.map((id) => {
                const def = IMAGE_PRESETS.find((p) => p.id === id);
                if (!def) return null;
                const active = presetId === id;
                const copy = t.imagePresets[id];
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onPresetChange(id)}
                    className={`ui-control rounded-xl border p-3 text-left ${
                      active
                        ? "border-accent bg-accent-soft ring-1 ring-accent/25"
                        : "border-line bg-inset hover:border-line-strong hover:bg-elevated"
                    }`}
                  >
                    <span
                      className={`block text-xs font-semibold ${
                        active ? "text-accent" : "text-ink"
                      }`}
                    >
                      {copy?.label ?? def.label}
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-4 text-ink-2">
                      {copy?.description ?? def.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <SelectField
              label={t.imageDownload.formatLabel}
              value={imageFormat}
              options={FORMAT_OPTIONS}
              onChange={onFormatChange}
            />
            <SelectField
              label={t.imageDownload.maxSizeLabel}
              value={maxEdge}
              options={sizeOptions}
              onChange={onMaxEdgeChange}
            />
          </div>

          {imageFormat !== "png" && (
            <>
              <SimpleQualityPicker
                tiers={qualityTiers}
                activeId={activeTierId}
                onSelect={onQualityChange}
              />
              <AdvancedOptionsDisclosure>
                <QualitySlider
                  value={quality}
                  min={40}
                  max={98}
                  label={qualityHint}
                  onChange={onQualityChange}
                />
              </AdvancedOptionsDisclosure>
            </>
          )}
        </div>
      )}

      <OutputDirField
        label={t.imageDownload.outputDirLabel}
        value={outputDir}
        placeholder={t.imageDownload.chooseOutputDir}
        onPick={onPickOutputDir}
      />
    </div>
  );
}

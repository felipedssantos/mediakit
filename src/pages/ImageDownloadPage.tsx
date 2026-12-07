import { ClipboardPaste, Download, HelpCircle, Loader2, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { ErrorBanner } from "../components/ErrorBanner";
import { FieldHint } from "../components/FieldHint";
import { GalleryImageGrid } from "../components/gallery/GalleryImageGrid";
import { ImageDownloadOptionsPanel } from "../components/gallery/ImageDownloadOptionsPanel";
import { ImageDownloadQueue } from "../components/gallery/ImageDownloadQueue";
import { QueueSidebar } from "../components/QueueSidebar";
import { StepHeader } from "../components/StepHeader";
import { StepProgressBar } from "../components/StepProgressBar";
import { useGalleryForm } from "../hooks/useGalleryForm";
import { useGalleryJobEvents, useGalleryJobs } from "../hooks/useGalleryJobs";
import { useT } from "../hooks/useLocale";
import { animatePageEnter } from "../lib/motion";

export function ImageDownloadPage() {
  const t = useT();
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => animatePageEnter(mainRef.current), []);

  useGalleryJobEvents();
  const jobs = useGalleryJobs((state) => state.jobs);
  const queueError = useGalleryJobs((state) => state.error);
  const cancel = useGalleryJobs((state) => state.cancel);
  const retry = useGalleryJobs((state) => state.retry);

  const form = useGalleryForm();
  const [showCookiesGuide, setShowCookiesGuide] = useState(false);

  async function handlePaste() {
    try {
      const clip = await navigator.clipboard.readText();
      if (!clip.trim()) return;
      form.setUrl(clip.trim());
    } catch {
      // Clipboard access may be blocked; user can paste directly with Ctrl+V.
    }
  }

  const selectedCount = form.selectedImages.length;
  const downloadLabel = form.busy
    ? t.common.queuing
    : selectedCount === 1
      ? t.imageDownload.downloadSingle
      : t.imageDownload.downloadMany(selectedCount);

  return (
    <main
      ref={mainRef}
      className="bg-studio-canvas flex h-full min-h-0 flex-col text-ink"
    >
      <header className="shrink-0 border-b border-line bg-surface px-6 py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-ink">
              {t.imageDownload.title}
            </h1>
            <p className="mt-0.5 text-sm text-ink-2">
              {t.imageDownload.detail}
            </p>
          </div>

          <StepProgressBar
            ariaLabel={t.imageDownload.stepsAriaLabel}
            steps={[
              t.imageDownload.stepLinkLabel,
              t.imageDownload.stepSelectLabel,
              t.imageDownload.stepDownloadLabel,
            ]}
            firstStepDone={Boolean(form.probeResult)}
          />
        </div>
      </header>

      <ErrorBanner message={form.error ?? queueError} />

      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(310px,36%)]">
        <div className="flex min-h-0 flex-col">
          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
            <div className="mx-auto flex max-w-4xl flex-col gap-6">
              <section>
                <StepHeader
                  step="1"
                  title={t.imageDownload.stepLinks}
                  right={
                    <button
                      type="button"
                      onClick={() => void handlePaste()}
                      className="ui-btn inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-elevated px-2.5 py-1 text-xs font-medium text-ink hover:border-accent hover:text-accent"
                    >
                      <ClipboardPaste size={13} />
                      <span>{t.imageDownload.pasteClipboard}</span>
                    </button>
                  }
                />

                <div className="surface-card rounded-2xl p-3.5">
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <input
                      type="url"
                      value={form.url}
                      onChange={(event) => form.setUrl(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" && !form.probing) {
                          event.preventDefault();
                          void form.handleProbe();
                        }
                      }}
                      placeholder={t.imageDownload.placeholder}
                      className="mono-num min-w-0 flex-1 rounded-xl border border-line bg-inset px-3 py-2 text-xs text-ink outline-none placeholder:text-ink-3 focus:border-accent"
                    />
                    <button
                      type="button"
                      disabled={form.probing || !form.url.trim()}
                      onClick={() => void form.handleProbe()}
                      className="ui-btn inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-line-strong bg-elevated px-3.5 py-2 text-xs font-medium text-ink hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {form.probing ? (
                        <Loader2
                          size={13}
                          className="animate-spin text-accent"
                        />
                      ) : (
                        <Search size={13} />
                      )}
                      <span>
                        {form.probing
                          ? t.imageDownload.analyzingButton
                          : t.imageDownload.analyzeButton}
                      </span>
                    </button>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2.5">
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <span className="min-w-0 truncate text-[11px] text-ink-2">
                        {form.cookiesPath
                          ? `${t.imageDownload.cookiesFileLabel}: ${form.cookiesPath}`
                          : t.imageDownload.cookiesOptional}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowCookiesGuide((prev) => !prev)}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-accent underline-offset-2 hover:underline"
                      >
                        <HelpCircle size={12} />
                        <span>{t.imageDownload.howToExportCookies}</span>
                      </button>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => void form.handlePickCookiesFile()}
                        className="ui-control rounded-lg border border-line bg-inset px-2.5 py-1 text-[11px] font-medium text-ink hover:border-accent hover:text-accent"
                      >
                        {t.imageDownload.pickCookiesFile}
                      </button>
                      {form.cookiesPath && (
                        <button
                          type="button"
                          onClick={() => form.setCookiesPath(null)}
                          className="ui-control rounded-lg border border-line bg-inset px-2 py-1 text-[11px] text-ink-2 hover:text-ink"
                        >
                          {t.sidecars.clearPath}
                        </button>
                      )}
                    </div>
                  </div>

                  {showCookiesGuide && (
                    <div className="mt-2.5 rounded-xl border border-line bg-inset p-3 text-xs">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="font-semibold text-ink">
                          {t.imageDownload.cookiesGuideTitle}
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowCookiesGuide(false)}
                          aria-label={t.imageDownload.cookiesGuideClose}
                          className="rounded-md p-0.5 text-ink-2 hover:bg-elevated hover:text-ink"
                        >
                          <X size={14} />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {t.imageDownload.cookiesGuideBrowsers.map((browser) => (
                          <div
                            key={browser.name}
                            className="rounded-lg border border-line bg-surface p-2.5"
                          >
                            <p className="font-semibold text-ink">
                              {browser.name}
                            </p>
                            <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-[11px] leading-4 text-ink-2">
                              {browser.steps.map((step, idx) => (
                                <li key={idx}>{step}</li>
                              ))}
                            </ol>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <FieldHint>{t.imageDownload.cookiesHint}</FieldHint>
              </section>

              {form.probeResult && (
                <section className="flex flex-col gap-4">
                  <StepHeader step="2" title={t.imageDownload.stepSelect} />
                  <GalleryImageGrid
                    result={form.probeResult}
                    selectedIds={form.selectedIds}
                    onToggle={form.toggleSelect}
                    onSelectAll={form.selectAll}
                    onClear={form.clearSelection}
                  />

                  <ImageDownloadOptionsPanel
                    outputMode={form.outputMode}
                    presetId={form.presetId}
                    imageFormat={form.imageFormat}
                    quality={form.quality}
                    maxEdge={form.maxEdge}
                    outputDir={form.outputDir}
                    onOutputModeChange={form.setOutputMode}
                    onPresetChange={form.setPreset}
                    onFormatChange={form.setImageFormat}
                    onQualityChange={form.setQuality}
                    onMaxEdgeChange={form.setMaxEdge}
                    onPickOutputDir={() => void form.handlePickOutputDir()}
                  />
                </section>
              )}
            </div>
          </div>

          <div className="shrink-0 border-t border-line bg-surface px-6 py-3.5">
            <div className="mx-auto flex max-w-4xl flex-col gap-1.5">
              <button
                type="button"
                disabled={form.busy || selectedCount === 0}
                onClick={() => void form.handleDownload()}
                className="ui-btn flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-ink shadow-sm hover:bg-accent-hover disabled:cursor-not-allowed disabled:bg-elevated disabled:text-ink-3 disabled:shadow-none"
              >
                {form.busy ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Download size={16} />
                )}
                <span>{downloadLabel}</span>
              </button>
            </div>
          </div>
        </div>

        <QueueSidebar title={t.imageDownload.queueTitle} count={jobs.length}>
          <ImageDownloadQueue
            jobs={jobs}
            onCancel={(id) => void cancel(id)}
            onRetry={(id) => void retry(id)}
          />
        </QueueSidebar>
      </div>
    </main>
  );
}

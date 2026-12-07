import { useCallback, useEffect, useMemo, useState } from "react";

import { pickCookiesFile, pickOutputDirectory } from "../lib/api/files";
import { probeGalleryUrl } from "../lib/api/gallery";
import { defaultPictureDir } from "../lib/api/screenshot";
import {
  imagePresetById,
  type ImageFormat,
  type ImagePresetId,
} from "../lib/imagePresets";
import type {
  AddImageDownloadRequest,
  GalleryProbeResult,
  ImageDownloadOptimization,
} from "../types/gallery";
import { formatErrorMessage } from "./createJobQueueStore";
import { useAppSettings } from "./useAppSettings";
import { useGalleryJobs } from "./useGalleryJobs";
import { getT } from "./useLocale";

const COOKIES_STORAGE_KEY = "mediakit.galleryCookiesPath";

function loadCookiesPath(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(COOKIES_STORAGE_KEY) || null;
  } catch {
    return null;
  }
}

export type GalleryMaxEdge = "original" | "1920" | "1280" | "800";

export function useGalleryForm() {
  const enqueueMany = useGalleryJobs((state) => state.enqueueMany);
  const appSettings = useAppSettings.getState();

  const [url, setUrl] = useState("");
  const [probing, setProbing] = useState(false);
  const [probeResult, setProbeResult] = useState<GalleryProbeResult | null>(
    null,
  );
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [outputMode, setOutputMode] = useState<"original" | "optimize">(
    "original",
  );
  const [presetId, setPresetIdState] =
    useState<ImagePresetId>("img_compress_web");
  const [imageFormat, setImageFormat] = useState<ImageFormat>("webp");
  const [quality, setQuality] = useState<number>(75);
  const [maxEdge, setMaxEdge] = useState<GalleryMaxEdge>("original");
  const [outputDir, setOutputDir] = useState<string>(
    appSettings.defaultOutputDir ?? "",
  );
  const [cookiesPath, setCookiesPathState] = useState<string | null>(
    loadCookiesPath,
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (appSettings.defaultOutputDir) return;
    void defaultPictureDir()
      .then((dir) => setOutputDir((prev) => prev || dir))
      .catch(() => {});
  }, [appSettings.defaultOutputDir]);

  const selectedImages = useMemo(() => {
    if (!probeResult) return [];
    return probeResult.images.filter((item) => selectedIds.has(item.id));
  }, [probeResult, selectedIds]);

  const setPreset = useCallback((id: ImagePresetId) => {
    setPresetIdState(id);
    const def = imagePresetById(id);
    if (!def) return;
    setImageFormat(def.format);
    if (def.defaultQuality !== null) {
      setQuality(def.defaultQuality);
    }
  }, []);

  const toggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const selectAll = useCallback(() => {
    if (!probeResult) return;
    setSelectedIds(new Set(probeResult.images.map((item) => item.id)));
  }, [probeResult]);

  const clearSelection = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  const handleProbe = useCallback(async () => {
    const trimmed = url.trim();
    if (!trimmed) {
      setError(getT().imageDownload.emptyUrlError);
      return;
    }

    setProbing(true);
    setError(null);
    setProbeResult(null);
    setSelectedIds(new Set());
    try {
      const result = await probeGalleryUrl(trimmed, cookiesPath);
      setProbeResult(result);
      setSelectedIds(new Set(result.images.map((item) => item.id)));
    } catch (err) {
      setProbeResult(null);
      setSelectedIds(new Set());
      setError(formatErrorMessage(err));
    } finally {
      setProbing(false);
    }
  }, [cookiesPath, url]);

  const setCookiesPath = useCallback((next: string | null) => {
    setCookiesPathState(next);
    if (typeof window === "undefined") return;
    try {
      if (next) {
        window.localStorage.setItem(COOKIES_STORAGE_KEY, next);
      } else {
        window.localStorage.removeItem(COOKIES_STORAGE_KEY);
      }
    } catch {
      // Ignore storage write errors.
    }
  }, []);

  const handlePickCookiesFile = useCallback(async () => {
    const chosen = await pickCookiesFile();
    if (chosen) {
      setCookiesPath(chosen);
    }
  }, [setCookiesPath]);

  const handlePickOutputDir = useCallback(async () => {
    const chosen = await pickOutputDirectory();
    if (chosen) {
      setOutputDir(chosen);
    }
  }, []);

  const handleDownload = useCallback(async () => {
    if (!probeResult || selectedImages.length === 0) {
      setError(getT().imageDownload.noSelectionError);
      return;
    }
    if (!outputDir.trim()) {
      setError(getT().imageDownload.missingOutputDirError);
      return;
    }

    const optimization: ImageDownloadOptimization =
      outputMode === "original"
        ? { mode: "original" }
        : {
            mode: "optimize",
            preset_id: presetId,
            image_format: imageFormat,
            quality: imageFormat === "png" ? null : quality,
            resolution: maxEdge,
          };

    const items: AddImageDownloadRequest[] = selectedImages.map((img) => ({
      image_url: img.url,
      page_url: probeResult.url,
      filename: img.filename,
      extension: img.extension,
      http_headers: img.http_headers,
      output_dir: outputDir,
      optimization,
    }));

    setBusy(true);
    setError(null);
    try {
      await enqueueMany(items);
    } catch (err) {
      setError(formatErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }, [
    enqueueMany,
    imageFormat,
    maxEdge,
    outputDir,
    outputMode,
    presetId,
    probeResult,
    quality,
    selectedImages,
  ]);

  return {
    url,
    setUrl,
    probing,
    probeResult,
    selectedIds,
    selectedImages,
    outputMode,
    setOutputMode,
    presetId,
    setPreset,
    imageFormat,
    setImageFormat,
    quality,
    setQuality,
    maxEdge,
    setMaxEdge,
    outputDir,
    setOutputDir,
    cookiesPath,
    setCookiesPath,
    busy,
    error,
    toggleSelect,
    selectAll,
    clearSelection,
    handleProbe,
    handlePickCookiesFile,
    handlePickOutputDir,
    handleDownload,
  };
}

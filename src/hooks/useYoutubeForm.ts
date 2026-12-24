import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { getT } from "./useLocale";
import { pickCookiesFile, pickOutputDirectory } from "../lib/api/files";
import { defaultDownloadDir, probeYoutube } from "../lib/api/youtube";
import {
  collectAvailableHeights,
  parseYoutubeUrls,
  resolveQualityForHeights,
} from "../lib/youtube";
import type { YoutubeDownloadOptions, YoutubeVideo } from "../types/youtube";
import { formatErrorMessage } from "./createJobQueueStore";
import { useAppSettings } from "./useAppSettings";
import { useYoutubeJobs } from "./useYoutubeJobs";

type PendingStatus = "idle" | "probing" | "ready" | "error";

export interface PendingYoutube {
  url: string;
  status: PendingStatus;
  video?: YoutubeVideo;
  error?: string;
  selectedAudioLanguages?: string[] | null;
}

export function useYoutubeForm() {
  const enqueueMany = useYoutubeJobs((state) => state.enqueueMany);
  const appSettings = useAppSettings.getState();

  const [urlText, setUrlText] = useState("");
  const [pending, setPending] = useState<PendingYoutube[]>([]);
  const [probing, setProbing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outputDir, setOutputDir] = useState<string>(
    appSettings.youtubeOutputDir ?? "",
  );
  const [mode, setMode] = useState<"video" | "audio">(appSettings.youtubeMode);
  const [quality, setQuality] =
    useState<YoutubeDownloadOptions["quality"]>(appSettings.youtubeQuality);
  const [audioFormat, setAudioFormat] =
    useState<YoutubeDownloadOptions["audio_format"]>(
      appSettings.youtubeAudioFormat,
    );
  const [allAudioTracks, setAllAudioTracks] = useState<boolean>(
    appSettings.youtubeAllAudioTracks,
  );
  const [cookiesPath, setCookiesPath] = useState<string | null>(null);

  const probedUrlsRef = useRef<Set<string>>(new Set());

  const readyItems = useMemo(
    () => pending.filter((item) => item.status === "ready" && item.video),
    [pending],
  );
  const availableHeights = useMemo(
    () => collectAvailableHeights(readyItems.map((item) => item.video)),
    [readyItems],
  );
  const effectiveQuality = useMemo(
    () =>
      resolveQualityForHeights(
        quality,
        availableHeights,
        appSettings.youtubeQuality,
      ),
    [quality, availableHeights, appSettings.youtubeQuality],
  );
  const urlCount = parseYoutubeUrls(urlText).length;

  useEffect(() => {
    if (appSettings.youtubeOutputDir) return;
    void defaultDownloadDir()
      .then(setOutputDir)
      .catch(() => setOutputDir(""));
  }, [appSettings.youtubeOutputDir]);

  function removePending(url: string) {
    probedUrlsRef.current.delete(url);
    setPending((items) => items.filter((item) => item.url !== url));
    setUrlText((text) =>
      text
        .split(/\r?\n/)
        .filter((line) => line.trim() !== url)
        .join("\n"),
    );
  }

  const probeUrls = useCallback(async (urls: string[], replaceAll: boolean) => {
    if (urls.length === 0) return;

    setProbing(true);
    setError(null);

    if (replaceAll) {
      probedUrlsRef.current = new Set(urls);
      setPending(urls.map((url) => ({ url, status: "probing" as const })));
    } else {
      urls.forEach((url) => probedUrlsRef.current.add(url));
      setPending((prev) => {
        const existing = new Set(prev.map((p) => p.url));
        const additions = urls
          .filter((url) => !existing.has(url))
          .map((url) => ({ url, status: "probing" as const }));
        return [...prev, ...additions];
      });
    }

    for (const url of urls) {
      try {
        const video = await probeYoutube(url, cookiesPath);
        setPending((items) =>
          items.map((item) =>
            item.url === url
              ? { ...item, status: "ready", video, error: undefined }
              : item,
          ),
        );
      } catch (err) {
        const message = formatErrorMessage(err);
        setPending((items) =>
          items.map((item) =>
            item.url === url
              ? { ...item, status: "error", error: message, video: undefined }
              : item,
          ),
        );
      }
    }

    setProbing(false);
  }, [cookiesPath]);

  useEffect(() => {
    const urls = parseYoutubeUrls(urlText);
    const fresh = urls.filter((url) => !probedUrlsRef.current.has(url));
    if (fresh.length === 0) return;

    const timer = window.setTimeout(() => {
      void probeUrls(fresh, false);
    }, 500);
    return () => window.clearTimeout(timer);
  }, [urlText, probeUrls]);

  async function handleProbe() {
    const urls = parseYoutubeUrls(urlText);
    if (urls.length === 0) {
      setError(getT().youtube.errNoLinks);
      return;
    }
    await probeUrls(urls, true);
  }

  async function handlePickFolder() {
    const directory = await pickOutputDirectory();
    if (directory) setOutputDir(directory);
  }

  async function handlePickCookiesFile() {
    const file = await pickCookiesFile();
    if (file) setCookiesPath(file);
  }

  function toggleAudioLanguage(url: string, language: string) {
    setPending((items) =>
      items.map((item) => {
        if (item.url !== url) return item;
        const allLangs = (item.video?.audio_tracks ?? []).map((t) => t.language);
        if (allLangs.length === 0) return item;
        const current = item.selectedAudioLanguages ?? allLangs;
        const exists = current.includes(language);
        if (exists) {
          if (current.length <= 1) return item;
          return {
            ...item,
            selectedAudioLanguages: current.filter((l) => l !== language),
          };
        }
        const next = [...current, language];
        return {
          ...item,
          selectedAudioLanguages: next.length >= allLangs.length ? null : next,
        };
      }),
    );
  }

  function selectAllAudioTracks(url: string) {
    setPending((items) =>
      items.map((item) =>
        item.url === url ? { ...item, selectedAudioLanguages: null } : item,
      ),
    );
  }

  function selectOriginalAudioOnly(url: string) {
    setPending((items) =>
      items.map((item) => {
        if (item.url !== url) return item;
        const tracks = item.video?.audio_tracks ?? [];
        const original = tracks.find((t) => t.is_original) ?? tracks[0];
        if (!original) return item;
        return { ...item, selectedAudioLanguages: [original.language] };
      }),
    );
  }

  async function handleDownload() {
    if (readyItems.length === 0) {
      setError(getT().youtube.errProbeFirst);
      return;
    }
    if (!outputDir) {
      setError(getT().youtube.errNoDir);
      return;
    }

    const baseOptions: YoutubeDownloadOptions = {
      mode,
      quality: effectiveQuality,
      audio_format: audioFormat,
      all_audio_tracks: allAudioTracks,
      cookies_path: cookiesPath?.trim() || undefined,
    };

    setBusy(true);
    setError(null);
    try {
      await enqueueMany(
        readyItems.map((item) => ({
          url: item.video!.url || item.url,
          title: item.video!.title,
          outputDir,
          options: {
            ...baseOptions,
            selected_audio_languages:
              allAudioTracks &&
              (item.video?.audio_tracks?.length ?? 0) >= 2 &&
              item.selectedAudioLanguages != null
                ? item.selectedAudioLanguages
                : undefined,
          },
        })),
      );
      probedUrlsRef.current.clear();
      setPending([]);
      setUrlText("");
    } catch (err) {
      setError(formatErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return {
    urlText,
    setUrlText,
    pending,
    readyItems,
    urlCount,
    probing,
    busy,
    error,
    outputDir,
    cookiesPath,
    setCookiesPath,
    mode,
    setMode,
    quality: effectiveQuality,
    availableHeights,
    setQuality,
    audioFormat,
    setAudioFormat,
    allAudioTracks,
    setAllAudioTracks,
    toggleAudioLanguage,
    selectAllAudioTracks,
    selectOriginalAudioOnly,
    removePending,
    handleProbe,
    handlePickFolder,
    handlePickCookiesFile,
    handleDownload,
  };
}

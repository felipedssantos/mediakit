import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useGalleryForm } from "./useGalleryForm";

const probeGalleryUrlMock = vi.fn();
const addImageDownloadsMock = vi.fn();

vi.mock("../lib/api/gallery", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../lib/api/gallery")>();
  return {
    ...actual,
    probeGalleryUrl: (...args: unknown[]) => probeGalleryUrlMock(...args),
    addImageDownloads: (...args: unknown[]) => addImageDownloadsMock(...args),
  };
});

vi.mock("../lib/api/screenshot", () => ({
  defaultPictureDir: vi.fn().mockResolvedValue("C:\\Users\\Test\\Pictures"),
}));

vi.mock("../lib/api/files", () => ({
  pickOutputDirectory: vi.fn().mockResolvedValue(null),
}));

const SAMPLE_RESULT = {
  source: "instagram",
  title: "Carrossel Teste",
  author: "nasa",
  url: "https://www.instagram.com/p/ABC/",
  skipped_videos: 1,
  images: [
    {
      id: "img_1",
      url: "https://cdn.example.com/1.jpg",
      thumbnail_url: "https://cdn.example.com/1.jpg",
      filename: "foto_1",
      extension: "jpg",
      width: 1080,
      height: 1350,
      http_headers: {},
    },
    {
      id: "img_2",
      url: "https://cdn.example.com/2.jpg",
      thumbnail_url: "https://cdn.example.com/2.jpg",
      filename: "foto_2",
      extension: "jpg",
      width: 1080,
      height: 1080,
      http_headers: {},
    },
    {
      id: "img_3",
      url: "https://cdn.example.com/3.png",
      thumbnail_url: "https://cdn.example.com/3.png",
      filename: "foto_3",
      extension: "png",
      width: 1920,
      height: 1080,
      http_headers: {},
    },
  ],
};

describe("useGalleryForm", () => {
  beforeEach(() => {
    probeGalleryUrlMock.mockReset();
    addImageDownloadsMock.mockReset();
    probeGalleryUrlMock.mockResolvedValue(SAMPLE_RESULT);
    addImageDownloadsMock.mockResolvedValue([]);
  });

  it("selects all images on probe and toggles selection cleanly", async () => {
    const { result } = renderHook(() => useGalleryForm());

    act(() => {
      result.current.setUrl("https://www.instagram.com/p/ABC/");
    });

    await act(async () => {
      await result.current.handleProbe();
    });

    expect(result.current.selectedIds.size).toBe(3);
    expect(result.current.selectedImages).toHaveLength(3);

    act(() => {
      result.current.toggleSelect("img_2");
    });
    expect(result.current.selectedIds.size).toBe(2);

    act(() => {
      result.current.clearSelection();
    });
    expect(result.current.selectedIds.size).toBe(0);

    act(() => {
      result.current.selectAll();
    });
    expect(result.current.selectedIds.size).toBe(3);
  });

  it("submits selected images with optimization settings", async () => {
    const { result } = renderHook(() => useGalleryForm());

    act(() => {
      result.current.setUrl("https://www.instagram.com/p/ABC/");
      result.current.setOutputDir("C:\\Out");
      result.current.setOutputMode("optimize");
      result.current.setPreset("img_compress_web");
      result.current.setMaxEdge("1280");
    });

    await act(async () => {
      await result.current.handleProbe();
    });

    act(() => {
      result.current.toggleSelect("img_2");
    });

    await act(async () => {
      await result.current.handleDownload();
    });

    expect(addImageDownloadsMock).toHaveBeenCalledTimes(1);
    const payload = addImageDownloadsMock.mock.calls[0][0];
    expect(payload).toHaveLength(2);
    expect(payload[0].output_dir).toBe("C:\\Out");
    expect(payload[0].optimization).toEqual({
      mode: "optimize",
      preset_id: "img_compress_web",
      image_format: "webp",
      quality: 75,
      resolution: "1280",
    });
  });

  it("clears previous probeResult immediately when starting a new probe", async () => {
    const { result } = renderHook(() => useGalleryForm());

    act(() => {
      result.current.setUrl("https://www.instagram.com/p/FIRST/");
    });
    await act(async () => {
      await result.current.handleProbe();
    });
    expect(result.current.probeResult?.images).toHaveLength(3);

    let resolveSecond!: (value: typeof SAMPLE_RESULT) => void;
    probeGalleryUrlMock.mockReturnValueOnce(
      new Promise((resolve) => {
        resolveSecond = resolve;
      }),
    );

    act(() => {
      result.current.setUrl("https://www.instagram.com/p/SECOND/");
    });

    let pendingPromise!: Promise<void>;
    act(() => {
      pendingPromise = result.current.handleProbe();
    });

    expect(result.current.probing).toBe(true);
    expect(result.current.probeResult).toBeNull();
    expect(result.current.selectedIds.size).toBe(0);

    await act(async () => {
      resolveSecond({
        ...SAMPLE_RESULT,
        url: "https://www.instagram.com/p/SECOND/",
        images: [SAMPLE_RESULT.images[0]],
      });
      await pendingPromise;
    });

    expect(result.current.probeResult?.images).toHaveLength(1);
    expect(result.current.selectedIds.size).toBe(1);
  });
});

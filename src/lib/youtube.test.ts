import { describe, expect, it } from "vitest";

import {
  collectAvailableHeights,
  formatResolutionLabel,
  parseYoutubeUrls,
  resolveQualityForHeights,
} from "./youtube";

describe("parseYoutubeUrls", () => {
  it("splits lines, trims whitespace, and drops empty lines", () => {
    const raw = "  https://youtu.be/abc  \n\n  https://youtube.com/watch?v=123 \r\n  ";
    expect(parseYoutubeUrls(raw)).toEqual([
      "https://youtu.be/abc",
      "https://youtube.com/watch?v=123",
    ]);
  });

  it("deduplicates repeated URLs preserving order", () => {
    const raw = [
      "https://youtu.be/first",
      "https://youtu.be/second",
      "https://youtu.be/first",
    ].join("\n");
    expect(parseYoutubeUrls(raw)).toEqual([
      "https://youtu.be/first",
      "https://youtu.be/second",
    ]);
  });

  it("returns an empty array for blank input", () => {
    expect(parseYoutubeUrls("   \r\n\t  ")).toEqual([]);
  });
});

describe("formatResolutionLabel", () => {
  it("formats standard resolution tiers and falls back to Np", () => {
    expect(formatResolutionLabel(2160)).toBe("4K UHD (2160p)");
    expect(formatResolutionLabel(1440)).toBe("2.5k QHD (1440p)");
    expect(formatResolutionLabel(1080)).toBe("1080p Full HD (FHD)");
    expect(formatResolutionLabel(720)).toBe("720p (HD)");
    expect(formatResolutionLabel(480)).toBe("480p (SD)");
    expect(formatResolutionLabel(360)).toBe("360p");
  });
});

describe("collectAvailableHeights & resolveQualityForHeights", () => {
  it("deduplicates and sorts heights descending", () => {
    const heights = collectAvailableHeights([
      {
        id: "1",
        title: "A",
        channel: "C",
        duration: 10,
        thumbnail: null,
        url: "https://youtu.be/1",
        source: "Youtube",
        available_heights: [720, 2160, 1080],
      },
      {
        id: "2",
        title: "B",
        channel: "C",
        duration: 10,
        thumbnail: null,
        url: "https://youtu.be/2",
        source: "Youtube",
        available_heights: [1440, 1080, 480],
      },
    ]);
    expect(heights).toEqual([2160, 1440, 1080, 720, 480]);
  });

  it("resolves best and missing heights to closest available option", () => {
    expect(resolveQualityForHeights("best", [2160, 1440, 1080])).toBe("2160p");
    expect(resolveQualityForHeights("1080p", [720, 480])).toBe("720p");
    expect(resolveQualityForHeights("2160p", [])).toBe("best");
  });
});

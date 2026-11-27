import { afterEach, describe, expect, it, vi } from "vitest";

import { loadGoogleFont } from "@/lib/ogFont";

describe("loadGoogleFont", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns no fonts when the network request fails", async () => {
    // Arrange
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("fetch failed")));

    // Act
    const fonts = await loadGoogleFont("Inter", 700, "Hello");

    // Assert
    expect(fonts).toEqual([]);
  });

  it("returns no fonts when the stylesheet has no TTF/OTF source", async () => {
    // Arrange
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("/* woff2 only */")));

    // Act
    const fonts = await loadGoogleFont("Inter", 400, "Hello");

    // Assert
    expect(fonts).toEqual([]);
  });
});

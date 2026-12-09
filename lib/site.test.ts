import { describe, expect, it } from "vitest";

import {
  getSectionIndex,
  resolveSiteUrl,
  sectionIds,
  sectionNav,
} from "@/lib/site";

describe("resolveSiteUrl", () => {
  it("falls back when the env value is missing or empty", () => {
    expect(resolveSiteUrl(undefined)).toBe("http://localhost:3000");
    expect(resolveSiteUrl("")).toBe("http://localhost:3000");
    expect(resolveSiteUrl("   ")).toBe("http://localhost:3000");
  });

  it("keeps a non-empty production URL", () => {
    expect(resolveSiteUrl("https://example.com")).toBe("https://example.com");
  });
});

describe("getSectionIndex", () => {
  it("returns a two-digit, one-based position that follows the nav order", () => {
    // Arrange
    const firstId = sectionIds[0];
    const lastId = sectionIds[sectionIds.length - 1];

    // Act
    const firstIndex = getSectionIndex(firstId);
    const lastIndex = getSectionIndex(lastId);

    // Assert
    expect(firstIndex).toBe("01");
    expect(lastIndex).toBe(String(sectionNav.length).padStart(2, "0"));
  });
});

describe("sectionIds", () => {
  it("derives element ids from nav hrefs without the leading #", () => {
    // Arrange
    const hrefs = sectionNav.map((item) => item.href);

    // Act
    const ids = sectionIds.map((id) => `#${id}`);

    // Assert
    expect(ids).toEqual(hrefs);
  });
});

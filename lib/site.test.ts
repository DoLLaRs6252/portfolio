import { describe, expect, it } from "vitest";

import { getSectionIndex, sectionIds, sectionNav } from "@/lib/site";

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

import { describe, expect, it } from "vitest";

import { getInPageTargetId, isPlainLeftClick } from "@/lib/inPageAnchor";

const PAGE = "https://example.com/";

describe("isPlainLeftClick", () => {
  it("accepts an unmodified primary button click", () => {
    expect(isPlainLeftClick(new MouseEvent("click", { button: 0 }))).toBe(true);
  });

  it("rejects modifier, middle, and aux clicks", () => {
    expect(
      isPlainLeftClick(new MouseEvent("click", { button: 0, metaKey: true })),
    ).toBe(false);
    expect(
      isPlainLeftClick(new MouseEvent("click", { button: 0, ctrlKey: true })),
    ).toBe(false);
    expect(isPlainLeftClick(new MouseEvent("click", { button: 1 }))).toBe(false);
  });
});

describe("getInPageTargetId", () => {
  it("returns the section id for relative and absolute same-page links", () => {
    // Arrange
    const relative = "#work";
    const absolute = "https://example.com/#contact";

    // Act
    const fromRelative = getInPageTargetId(relative, PAGE);
    const fromAbsolute = getInPageTargetId(absolute, PAGE);

    // Assert
    expect(fromRelative).toBe("work");
    expect(fromAbsolute).toBe("contact");
  });

  it("ignores links to other pages, other sites, and a bare #", () => {
    // Arrange
    const otherPath = "https://example.com/blog#intro";
    const otherSite = "https://github.com/#readme";
    const bareHash = "#";

    // Act
    const results = [otherPath, otherSite, bareHash].map((href) =>
      getInPageTargetId(href, PAGE),
    );

    // Assert
    expect(results).toEqual([null, null, null]);
  });
});

import { describe, expect, it } from "vitest";

import {
  getSectionIndex,
  getWorkAnchorId,
  sectionIds,
  sectionNav,
  site,
} from "@/lib/site";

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

describe("heroProof", () => {
  it("repeats impact figures that already appear in the portfolio copy", () => {
    // Arrange
    const copy = [
      site.description,
      ...site.work.map((item) => item.summary),
      ...site.work.flatMap((item) => item.highlights),
    ].join(" ");

    // Act
    const missing = site.heroProof.filter(
      (item) => !copy.includes(item.value) || !copy.includes(item.label),
    );

    // Assert
    expect(missing).toEqual([]);
  });
});

describe("work anchors", () => {
  it("gives every featured project a unique in-page id", () => {
    // Arrange
    const ids = site.work.map((item) => item.id);

    // Act
    const uniqueIds = new Set(ids);
    const anchors = ids.map((id) => getWorkAnchorId(id));

    // Assert
    expect(uniqueIds.size).toBe(ids.length);
    expect(anchors).toEqual(ids.map((id) => `work-${id}`));
  });

  it("gives every featured project a screenshot or an architecture diagram", () => {
    // Arrange
    const projects = site.work;

    // Act
    const withoutVisual = projects.filter(
      (item) => !item.images?.length && !item.architecture,
    );

    // Assert
    expect(withoutVisual).toEqual([]);
  });

  it("links every experience role to a matching selected-work project", () => {
    // Arrange
    const workIds = new Set(site.work.map((item) => item.id));

    // Act
    const unmatched = site.experience.filter(
      (item) => !item.workId || !workIds.has(item.workId),
    );

    // Assert
    expect(unmatched).toEqual([]);
  });
});

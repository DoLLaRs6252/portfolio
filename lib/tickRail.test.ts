import { describe, expect, it } from "vitest";

import { getTickEmphasis } from "@/lib/tickRail";

describe("getTickEmphasis", () => {
  it("fully highlights the tick at the current scroll progress", () => {
    // Arrange
    const count = 41;

    // Act
    const atTop = getTickEmphasis(0, count, 0);
    const atMiddle = getTickEmphasis(20, count, 0.5);
    const atBottom = getTickEmphasis(40, count, 1);

    // Assert
    expect([atTop, atMiddle, atBottom]).toEqual([1, 1, 1]);
  });

  it("fades neighbours out and leaves distant ticks at zero", () => {
    // Arrange
    const count = 41;

    // Act
    const neighbour = getTickEmphasis(21, count, 0.5);
    const distant = getTickEmphasis(30, count, 0.5);

    // Assert
    expect(neighbour).toBeCloseTo(2 / 3);
    expect(distant).toBe(0);
  });
});

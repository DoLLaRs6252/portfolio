import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { useScrolledPast } from "@/hooks/useScrolledPast";

function scrollWindowTo(y: number): void {
  Object.defineProperty(window, "scrollY", { value: y, configurable: true });
  window.dispatchEvent(new Event("scroll"));
}

describe("useScrolledPast", () => {
  beforeEach(() => {
    Object.defineProperty(window, "innerHeight", {
      value: 1000,
      configurable: true,
    });
    scrollWindowTo(0);
  });

  afterEach(() => {
    scrollWindowTo(0);
  });

  it("is false while the page is above the threshold", () => {
    // Arrange
    const { result } = renderHook(() => useScrolledPast(0.9));

    // Act
    act(() => scrollWindowTo(800));

    // Assert
    expect(result.current).toBe(false);
  });

  it("turns true after scrolling past the viewport ratio and back to false above it", () => {
    // Arrange
    const { result } = renderHook(() => useScrolledPast(0.9));

    // Act
    act(() => scrollWindowTo(901));
    const pastThreshold = result.current;
    act(() => scrollWindowTo(100));

    // Assert
    expect(pastThreshold).toBe(true);
    expect(result.current).toBe(false);
  });
});

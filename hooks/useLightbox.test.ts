import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useLightbox } from "@/hooks/useLightbox";

describe("useLightbox", () => {
  it("starts closed and opens on the chosen image", () => {
    // Arrange
    const { result } = renderHook(() => useLightbox(3));
    const initial = result.current.activeIndex;

    // Act
    act(() => result.current.open(1));

    // Assert
    expect(initial).toBeNull();
    expect(result.current.activeIndex).toBe(1);
  });

  it("wraps from the last image to the first and back", () => {
    // Arrange
    const { result } = renderHook(() => useLightbox(3));
    act(() => result.current.open(2));

    // Act
    act(() => result.current.showNext());
    const afterNext = result.current.activeIndex;
    act(() => result.current.showPrevious());

    // Assert
    expect(afterNext).toBe(0);
    expect(result.current.activeIndex).toBe(2);
  });

  it("ignores navigation while closed and resets on close", () => {
    // Arrange
    const { result } = renderHook(() => useLightbox(3));

    // Act
    act(() => result.current.showNext());
    const whileClosed = result.current.activeIndex;
    act(() => result.current.open(1));
    act(() => result.current.close());

    // Assert
    expect(whileClosed).toBeNull();
    expect(result.current.activeIndex).toBeNull();
  });
});

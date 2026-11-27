import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { useReducedMotion } from "@/hooks/useReducedMotion";

type FakeMediaQuery = {
  setMatches: (matches: boolean) => void;
  listenerCount: () => number;
};

function installMatchMedia(initialMatches: boolean): FakeMediaQuery {
  let matches = initialMatches;
  const listeners = new Set<() => void>();

  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: (query: string) => ({
      media: query,
      get matches() {
        return matches;
      },
      addEventListener: (_type: string, listener: () => void) => listeners.add(listener),
      removeEventListener: (_type: string, listener: () => void) => listeners.delete(listener),
    }),
  });

  return {
    setMatches: (next) => {
      matches = next;
      listeners.forEach((listener) => listener());
    },
    listenerCount: () => listeners.size,
  };
}

describe("useReducedMotion", () => {
  afterEach(() => {
    cleanup();
  });

  it("returns true on the first client render when the user prefers reduced motion", () => {
    // Arrange
    installMatchMedia(true);

    // Act
    const { result } = renderHook(() => useReducedMotion());

    // Assert
    expect(result.current).toBe(true);
  });

  it("follows changes to the preference", () => {
    // Arrange
    const media = installMatchMedia(false);
    const { result } = renderHook(() => useReducedMotion());

    // Act
    act(() => media.setMatches(true));

    // Assert
    expect(result.current).toBe(true);
  });

  it("stops listening after unmount", () => {
    // Arrange
    const media = installMatchMedia(false);
    const { unmount } = renderHook(() => useReducedMotion());

    // Act
    unmount();

    // Assert
    expect(media.listenerCount()).toBe(0);
  });
});

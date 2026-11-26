import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { useLockScroll } from "@/hooks/useLockScroll";

const isLocked = (): boolean =>
  document.documentElement.classList.contains("overflow-hidden");

describe("useLockScroll", () => {
  afterEach(() => {
    document.documentElement.classList.remove("overflow-hidden");
  });

  it("locks page scroll while locked and releases it afterwards", () => {
    // Arrange
    const { rerender } = renderHook(({ locked }) => useLockScroll(locked), {
      initialProps: { locked: true },
    });
    const whileOpen = isLocked();

    // Act
    rerender({ locked: false });

    // Assert
    expect(whileOpen).toBe(true);
    expect(isLocked()).toBe(false);
  });

  it("stays locked until every modal that locked it has closed", () => {
    // Arrange
    const first = renderHook(() => useLockScroll(true));
    const second = renderHook(() => useLockScroll(true));

    // Act
    first.unmount();
    const afterFirstClosed = isLocked();
    second.unmount();

    // Assert
    expect(afterFirstClosed).toBe(true);
    expect(isLocked()).toBe(false);
  });
});

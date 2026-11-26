import { cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useCursorGlow } from "@/hooks/useCursorGlow";

function movePointer(pointerType: string): void {
  const event = new MouseEvent("pointermove", { clientX: 40, clientY: 30 });
  Object.defineProperty(event, "pointerType", { value: pointerType });
  window.dispatchEvent(event);
}

const glowX = (): string =>
  document.querySelector<HTMLElement>(".glow-surface")?.style.getPropertyValue("--glow-x") ?? "";

describe("useCursorGlow", () => {
  beforeEach(() => {
    document.body.innerHTML = '<section class="glow-surface"></section>';
    vi.stubGlobal("matchMedia", () => ({
      matches: false,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    }));
    // Like the real thing, frames run asynchronously; tests flush them with timers.
    vi.useFakeTimers();
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) =>
      setTimeout(() => callback(0), 16),
    );
  });

  afterEach(() => {
    // No vitest globals here, so Testing Library cannot auto-unmount between tests.
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("lights the surface under a moving mouse and clears it when the mouse leaves the window", () => {
    // Arrange
    renderHook(() => useCursorGlow());

    // Act
    movePointer("mouse");
    vi.runOnlyPendingTimers();
    const whileHovering = glowX();
    document.dispatchEvent(new MouseEvent("mouseout", { relatedTarget: null }));
    vi.runOnlyPendingTimers();

    // Assert
    expect(whileHovering).toBe("40px");
    expect(glowX()).toBe("");
  });

  it("ignores touch input", () => {
    // Arrange
    renderHook(() => useCursorGlow());

    // Act
    movePointer("touch");
    vi.runOnlyPendingTimers();

    // Assert
    expect(glowX()).toBe("");
  });
});

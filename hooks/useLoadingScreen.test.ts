import { describe, expect, it } from "vitest";

import { getLoaderProgressTween, HOLD_PROGRESS } from "@/hooks/useLoadingScreen";

describe("getLoaderProgressTween", () => {
  it("holds short of 100 while assets are still loading", () => {
    // Arrange / Act
    const tween = getLoaderProgressTween(false);

    // Assert
    expect(tween.value).toBe(HOLD_PROGRESS);
    expect(tween.value).toBeLessThan(100);
  });

  it("finishes at 100 once assets are ready", () => {
    // Arrange / Act
    const tween = getLoaderProgressTween(true);

    // Assert
    expect(tween.value).toBe(100);
    expect(tween.duration).toBeGreaterThan(0);
  });
});

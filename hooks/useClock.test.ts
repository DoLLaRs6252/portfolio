import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useClock } from "@/hooks/useClock";

describe("useClock", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-11-26T07:32:05.400Z"));
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("shares one interval between subscribers and stops it when the last one leaves", () => {
    // Arrange
    const setIntervalSpy = vi.spyOn(globalThis, "setInterval");
    const clearIntervalSpy = vi.spyOn(globalThis, "clearInterval");

    // Act
    const first = renderHook(() => useClock());
    const second = renderHook(() => useClock());
    const startedIntervals = setIntervalSpy.mock.calls.length;
    first.unmount();
    const clearedWhileOneLeft = clearIntervalSpy.mock.calls.length;
    second.unmount();

    // Assert
    expect(startedIntervals).toBe(1);
    expect(clearedWhileOneLeft).toBe(0);
    expect(clearIntervalSpy).toHaveBeenCalledTimes(1);
  });

  it("reports the time floored to the second and advances each tick", () => {
    // Arrange
    const { result } = renderHook(() => useClock());
    const start = result.current;

    // Act
    act(() => vi.advanceTimersByTime(1000));

    // Assert
    expect(start).toBe(Date.parse("2026-11-26T07:32:05.000Z"));
    expect(result.current).toBe(Date.parse("2026-11-26T07:32:06.000Z"));
  });
});

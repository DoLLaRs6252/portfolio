import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

const writeText = vi.fn();

describe("useCopyToClipboard", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
  });

  afterEach(() => {
    // No vitest globals here, so Testing Library cannot auto-unmount between tests.
    cleanup();
    vi.useRealTimers();
    writeText.mockReset();
  });

  it("copies the text, reports success, then resets to idle", async () => {
    // Arrange
    writeText.mockResolvedValue(undefined);
    const { result } = renderHook(() => useCopyToClipboard(2000));

    // Act
    await act(() => result.current.copy("hello@example.com"));
    const afterCopy = result.current.state;
    act(() => vi.advanceTimersByTime(2000));

    // Assert
    expect(writeText).toHaveBeenCalledWith("hello@example.com");
    expect(afterCopy).toBe("copied");
    expect(result.current.state).toBe("idle");
  });

  it("reports failure when the clipboard is unavailable", async () => {
    // Arrange
    writeText.mockRejectedValue(new Error("NotAllowedError"));
    Object.defineProperty(document, "execCommand", { value: () => false, configurable: true });
    const { result } = renderHook(() => useCopyToClipboard());

    // Act
    await act(() => result.current.copy("hello@example.com"));

    // Assert
    expect(result.current.state).toBe("failed");
  });

  it("restarts the reset timer when copying again before it fires", async () => {
    // Arrange
    writeText.mockResolvedValue(undefined);
    const { result } = renderHook(() => useCopyToClipboard(2000));
    await act(() => result.current.copy("first@example.com"));
    act(() => vi.advanceTimersByTime(1500));

    // Act
    await act(() => result.current.copy("second@example.com"));
    act(() => vi.advanceTimersByTime(1500));
    const beforeSecondReset = result.current.state;
    act(() => vi.advanceTimersByTime(500));

    // Assert
    expect(beforeSecondReset).toBe("copied");
    expect(result.current.state).toBe("idle");
  });

  it("clears the pending reset timer on unmount", async () => {
    // Arrange
    writeText.mockResolvedValue(undefined);
    const { result, unmount } = renderHook(() => useCopyToClipboard(2000));
    await act(() => result.current.copy("hello@example.com"));

    // Act
    unmount();

    // Assert
    expect(vi.getTimerCount()).toBe(0);
  });
});

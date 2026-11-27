import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { copyText } from "@/lib/clipboard";

const writeText = vi.fn();
const execCommand = vi.fn();

function setClipboard(value: { writeText: typeof writeText } | undefined): void {
  Object.defineProperty(navigator, "clipboard", { value, configurable: true });
}

describe("copyText", () => {
  beforeEach(() => {
    Object.defineProperty(document, "execCommand", { value: execCommand, configurable: true });
  });

  afterEach(() => {
    writeText.mockReset();
    execCommand.mockReset();
    document.body.innerHTML = "";
  });

  it("uses the Clipboard API when it is available", async () => {
    // Arrange
    setClipboard({ writeText });
    writeText.mockResolvedValue(undefined);

    // Act
    await copyText("hello@example.com");

    // Assert
    expect(writeText).toHaveBeenCalledWith("hello@example.com");
    expect(execCommand).not.toHaveBeenCalled();
  });

  it("falls back to copying a selection on pages without the Clipboard API", async () => {
    // Arrange
    setClipboard(undefined);
    let selected = "";
    execCommand.mockImplementation(() => {
      const textarea = document.querySelector("textarea");
      selected = textarea?.value.slice(textarea.selectionStart, textarea.selectionEnd) ?? "";
      return true;
    });

    // Act
    await copyText("hello@example.com");

    // Assert
    expect(execCommand).toHaveBeenCalledWith("copy");
    expect(selected).toBe("hello@example.com");
    expect(document.querySelector("textarea")).toBeNull();
  });

  it("falls back when the Clipboard API is blocked", async () => {
    // Arrange
    setClipboard({ writeText });
    writeText.mockRejectedValue(new Error("NotAllowedError"));
    execCommand.mockReturnValue(true);

    // Act
    await copyText("hello@example.com");

    // Assert
    expect(execCommand).toHaveBeenCalledWith("copy");
  });

  it("rejects when neither way is allowed", async () => {
    // Arrange
    setClipboard(undefined);
    execCommand.mockReturnValue(false);

    // Act
    const attempt = copyText("hello@example.com");

    // Assert
    await expect(attempt).rejects.toThrow();
  });
});

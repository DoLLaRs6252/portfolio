import { afterEach, describe, expect, it, vi } from "vitest";

import { hasSeenIntro, markIntroSeen } from "@/lib/loading";

describe("intro session flag", () => {
  afterEach(() => {
    window.sessionStorage.clear();
  });

  it("reports the intro as unseen on a fresh session", () => {
    // Arrange — fresh storage from afterEach

    // Act
    const seen = hasSeenIntro();

    // Assert
    expect(seen).toBe(false);
  });

  it("remembers the intro once it has been marked as seen", () => {
    // Arrange
    markIntroSeen();

    // Act
    const seen = hasSeenIntro();

    // Assert
    expect(seen).toBe(true);
  });

  it("treats blocked storage as unseen instead of throwing", () => {
    // Arrange
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("SecurityError");
    });

    // Act
    const seen = hasSeenIntro();

    // Assert
    expect(seen).toBe(false);
  });
});

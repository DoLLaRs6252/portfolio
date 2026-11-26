import { describe, expect, it } from "vitest";

import { isOngoingPeriod } from "@/lib/period";

describe("isOngoingPeriod", () => {
  it("recognises a period that runs to the present", () => {
    // Arrange
    const current = "Oct 2026 – Present";

    // Act
    const ongoing = isOngoingPeriod(current);

    // Assert
    expect(ongoing).toBe(true);
  });

  it("treats a closed date range as finished", () => {
    // Arrange
    const past = "Sep 2025 – Aug 2026";

    // Act
    const ongoing = isOngoingPeriod(past);

    // Assert
    expect(ongoing).toBe(false);
  });
});

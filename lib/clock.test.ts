import { describe, expect, it } from "vitest";

import { formatClock } from "@/lib/clock";

describe("formatClock", () => {
  it("shows 24-hour time in the requested time zone", () => {
    // Arrange
    const instant = new Date("2026-11-26T07:32:05Z");

    // Act
    const bangkok = formatClock(instant, "Asia/Bangkok");

    // Assert
    expect(bangkok).toBe("14:32:05");
  });

  it("writes midnight as 00 rather than 24", () => {
    // Arrange
    const midnightInBangkok = new Date("2026-11-26T17:00:00Z");

    // Act
    const time = formatClock(midnightInBangkok, "Asia/Bangkok");

    // Assert
    expect(time).toBe("00:00:00");
  });
});

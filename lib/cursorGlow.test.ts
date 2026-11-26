import { describe, expect, it } from "vitest";

import { isNearBox } from "@/lib/cursorGlow";

const BOX = { left: 0, top: 100, right: 1000, bottom: 600 };

describe("isNearBox", () => {
  it("counts a point inside the box, or just outside within the radius", () => {
    // Arrange
    const inside = { x: 500, y: 300 };
    const justAbove = { x: 500, y: 40 };

    // Act
    const results = [isNearBox(BOX, inside, 100), isNearBox(BOX, justAbove, 100)];

    // Assert
    expect(results).toEqual([true, true]);
  });

  it("ignores a point further away than the radius", () => {
    // Arrange
    const farBelow = { x: 500, y: 900 };

    // Act
    const near = isNearBox(BOX, farBelow, 100);

    // Assert
    expect(near).toBe(false);
  });
});

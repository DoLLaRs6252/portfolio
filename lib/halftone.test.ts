import { describe, expect, it } from "vitest";

import {
  createHalftoneDots,
  rotateAround,
  stepDot,
  type DotPhysics,
  type HalftoneDot,
} from "@/lib/halftone";

const PHYSICS: DotPhysics = {
  stiffness: 0.08,
  damping: 0.82,
  repelRadius: 80,
  repelStrength: 3,
};

function dotAt(x: number, y: number): HalftoneDot {
  return { homeX: x, homeY: y, size: 4, x, y, vx: 0, vy: 0 };
}

describe("createHalftoneDots", () => {
  it("keeps only cells bright enough and sizes them by intensity", () => {
    // Arrange: left half bright, right half dark
    const intensityAt = (x: number): number => (x < 50 ? 1 : 0);

    // Act
    const dots = createHalftoneDots(100, 20, 10, intensityAt);

    // Assert
    expect(dots).toHaveLength(10);
    expect(dots.every((dot) => dot.homeX < 50)).toBe(true);
    expect(dots[0].size).toBeCloseTo(8.5);
  });
});

describe("stepDot", () => {
  it("pushes a dot away from a pointer that is close to it", () => {
    // Arrange
    const dot = dotAt(100, 100);

    // Act
    stepDot(dot, { x: 100, y: 100 }, { x: 90, y: 100 }, PHYSICS);

    // Assert
    expect(dot.x).toBeGreaterThan(100);
    expect(dot.y).toBe(100);
  });

  it("springs a displaced dot back to its target once the pointer is gone", () => {
    // Arrange
    const dot = { ...dotAt(100, 100), x: 140 };

    // Act
    for (let frame = 0; frame < 240; frame++) {
      stepDot(dot, { x: 100, y: 100 }, null, PHYSICS);
    }

    // Assert
    expect(dot.x).toBeCloseTo(100, 1);
  });
});

describe("rotateAround", () => {
  it("turns a point a quarter turn around the centre", () => {
    // Arrange
    const point = { x: 10, y: 0 };

    // Act
    const rotated = rotateAround(point, { x: 0, y: 0 }, Math.PI / 2);

    // Assert
    expect(rotated.x).toBeCloseTo(0);
    expect(rotated.y).toBeCloseTo(10);
  });
});

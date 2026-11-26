import { describe, expect, it } from "vitest";

import { getWaveInfluence } from "@/lib/wave";

describe("getWaveInfluence", () => {
  it("is strongest right under the cursor and the same on either side", () => {
    // Arrange / Act
    const center = getWaveInfluence(0);
    const left = getWaveInfluence(-1);
    const right = getWaveInfluence(1);

    // Assert
    expect(center).toBe(1);
    expect(left).toBeCloseTo(right);
    expect(left).toBeLessThan(center);
  });

  it("fades to almost nothing a few letters away", () => {
    // Arrange / Act
    const far = getWaveInfluence(5);

    // Assert
    expect(far).toBeLessThan(0.01);
  });
});

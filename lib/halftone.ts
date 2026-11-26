export type Point = { x: number; y: number };

export type HalftoneDot = {
  homeX: number;
  homeY: number;
  /** Side of the square pixel, scaled by the sampled intensity. */
  size: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
};

export type DotPhysics = {
  /** Pull back toward the target each frame (0–1). */
  stiffness: number;
  /** Velocity kept each frame (0–1). */
  damping: number;
  repelRadius: number;
  repelStrength: number;
};

/**
 * Samples an intensity field on a square grid; every cell bright enough becomes a
 * dot whose size follows the intensity, like a halftone print.
 */
export function createHalftoneDots(
  width: number,
  height: number,
  spacing: number,
  intensityAt: (x: number, y: number) => number,
  minIntensity = 0.08,
): HalftoneDot[] {
  const dots: HalftoneDot[] = [];

  for (let y = spacing / 2; y < height; y += spacing) {
    for (let x = spacing / 2; x < width; x += spacing) {
      const intensity = intensityAt(x, y);
      if (intensity < minIntensity) continue;

      dots.push({
        homeX: x,
        homeY: y,
        size: spacing * 0.85 * Math.min(1, intensity),
        x,
        y,
        vx: 0,
        vy: 0,
      });
    }
  }

  return dots;
}

/** Spring the dot toward its target and push it away from a nearby pointer. Mutates `dot`. */
export function stepDot(
  dot: HalftoneDot,
  target: Point,
  pointer: Point | null,
  physics: DotPhysics,
): void {
  let ax = (target.x - dot.x) * physics.stiffness;
  let ay = (target.y - dot.y) * physics.stiffness;

  if (pointer) {
    const dx = dot.x - pointer.x;
    const dy = dot.y - pointer.y;
    const distance = Math.hypot(dx, dy);

    if (distance > 0.001 && distance < physics.repelRadius) {
      const force = (1 - distance / physics.repelRadius) * physics.repelStrength;
      ax += (dx / distance) * force;
      ay += (dy / distance) * force;
    }
  }

  dot.vx = (dot.vx + ax) * physics.damping;
  dot.vy = (dot.vy + ay) * physics.damping;
  dot.x += dot.vx;
  dot.y += dot.vy;
}

export function rotateAround(point: Point, center: Point, angle: number): Point {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const dx = point.x - center.x;
  const dy = point.y - center.y;

  return {
    x: center.x + dx * cos - dy * sin,
    y: center.y + dx * sin + dy * cos,
  };
}

/** Deterministic 0–1 noise per grid position, for an organic, dithered texture. */
export function hashNoise(x: number, y: number): number {
  const value = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

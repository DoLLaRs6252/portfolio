export type Point = { x: number; y: number };
export type Box = { left: number; top: number; right: number; bottom: number };

/** True when a circle of `radius` around `point` overlaps the box. */
export function isNearBox(box: Box, point: Point, radius: number): boolean {
  const nearestX = Math.min(Math.max(point.x, box.left), box.right);
  const nearestY = Math.min(Math.max(point.y, box.top), box.bottom);
  return Math.hypot(point.x - nearestX, point.y - nearestY) <= radius;
}

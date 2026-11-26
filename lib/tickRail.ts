/**
 * How strongly a rail tick is highlighted (0–1) for a scroll progress (0–1):
 * the tick nearest the progress point is full strength, fading out over `spread` ticks.
 */
export function getTickEmphasis(
  index: number,
  count: number,
  progress: number,
  spread = 3,
): number {
  const activeIndex = progress * (count - 1);
  const distance = Math.abs(index - activeIndex);
  return Math.max(0, 1 - distance / spread);
}

/**
 * How strongly a letter reacts (0–1) to the cursor, from the horizontal distance
 * between them measured in letter widths: a bell curve, so the letter under the
 * cursor moves most and its neighbours follow less and less.
 */
export function getWaveInfluence(distanceInLetters: number, spread = 1.4): number {
  return Math.exp(-(distanceInLetters ** 2) / (2 * spread ** 2));
}

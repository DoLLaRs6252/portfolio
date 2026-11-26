/** Media query for a mouse-like pointer that can hover. */
export const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

/** True when the primary pointer is a mouse or trackpad (false during SSR). */
export function hasFinePointer(): boolean {
  return typeof window !== "undefined" && window.matchMedia(FINE_POINTER_QUERY).matches;
}

"use client";

import { useCursorGlow } from "@/hooks/useCursorGlow";

/** Mounts the mouse-following light for every `.glow-surface` on the page. Renders nothing. */
export function CursorGlow(): null {
  useCursorGlow();
  return null;
}

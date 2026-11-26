import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
let currentSecond = 0;
let timer: ReturnType<typeof setInterval> | null = null;

function tick(): void {
  currentSecond = Math.floor(Date.now() / 1000) * 1000;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (!timer) {
    tick();
    timer = setInterval(tick, 1000);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && timer) {
      clearInterval(timer);
      timer = null;
    }
  };
}

const getSnapshot = (): number => currentSecond;
const getServerSnapshot = (): number => 0;

/**
 * Current time (ms, floored to the second) shared by every subscriber through one
 * interval. Null on the server and during hydration so markup always matches.
 */
export function useClock(): number | null {
  const now = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return now === 0 ? null : now;
}

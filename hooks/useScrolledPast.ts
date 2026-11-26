"use client";

import { useCallback, useSyncExternalStore } from "react";

function subscribe(onStoreChange: () => void): () => void {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  window.addEventListener("resize", onStoreChange);

  return () => {
    window.removeEventListener("scroll", onStoreChange);
    window.removeEventListener("resize", onStoreChange);
  };
}

function getServerSnapshot(): boolean {
  return false;
}

/** True once the page is scrolled past `viewportRatio` × viewport height. */
export function useScrolledPast(viewportRatio: number): boolean {
  const getSnapshot = useCallback(
    (): boolean => window.scrollY > window.innerHeight * viewportRatio,
    [viewportRatio],
  );

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

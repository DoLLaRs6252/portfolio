import { useEffect } from "react";

const LOCK_CLASS = "overflow-hidden";
let activeLocks = 0;

/**
 * Stops the page behind a modal from scrolling while `locked` is true. Counted, so
 * two open modals don't unlock each other.
 */
export function useLockScroll(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;

    activeLocks += 1;
    document.documentElement.classList.add(LOCK_CLASS);

    return () => {
      activeLocks -= 1;
      if (activeLocks === 0) {
        document.documentElement.classList.remove(LOCK_CLASS);
      }
    };
  }, [locked]);
}

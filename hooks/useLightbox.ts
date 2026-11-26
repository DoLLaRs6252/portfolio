import { useCallback, useState } from "react";

export type LightboxControls = {
  /** Index of the image on screen, or null while the lightbox is closed. */
  activeIndex: number | null;
  open: (index: number) => void;
  close: () => void;
  showNext: () => void;
  showPrevious: () => void;
};

function wrapIndex(index: number, count: number): number {
  return (index + count) % count;
}

/** Tracks which image a lightbox shows; next/previous wrap around the ends. */
export function useLightbox(count: number): LightboxControls {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const open = useCallback(
    (index: number) => setActiveIndex(wrapIndex(index, count)),
    [count],
  );
  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setActiveIndex((current) =>
        current === null ? null : wrapIndex(current + delta, count),
      ),
    [count],
  );
  const showNext = useCallback(() => step(1), [step]);
  const showPrevious = useCallback(() => step(-1), [step]);

  return { activeIndex, open, close, showNext, showPrevious };
}

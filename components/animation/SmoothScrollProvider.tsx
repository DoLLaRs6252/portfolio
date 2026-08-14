"use client";

import Lenis from "lenis";
import { useEffect } from "react";

type SmoothScrollProviderProps = {
  children: React.ReactNode;
};

export function SmoothScrollProvider({
  children,
}: SmoothScrollProviderProps): React.ReactElement {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.8,
      smoothWheel: true,
    });

    let animationFrameId = 0;

    const runSmoothScrollFrame = (time: number): void => {
      lenis.raf(time);

      animationFrameId = requestAnimationFrame(runSmoothScrollFrame);
    };

    animationFrameId = requestAnimationFrame(runSmoothScrollFrame);

    return () => {
      cancelAnimationFrame(animationFrameId);

      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

"use client";

import Lenis from "lenis";
import { useEffect } from "react";

import { useInPageAnchors } from "@/hooks/useInPageAnchors";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type SmoothScrollProviderProps = {
  children: React.ReactNode;
};

export function SmoothScrollProvider({
  children,
}: SmoothScrollProviderProps): React.ReactElement {
  const prefersReducedMotion = useReducedMotion();
  useInPageAnchors(!prefersReducedMotion);

  // Always start at the top: the hero intro replays on every load, and Chrome's
  // restoration can land mid-page when the hero's height differs between loads.
  // Section links never write a #hash, so clear one that arrived with the URL to
  // keep the address bar matching a page that starts at the top.
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    if (window.location.hash) {
      const { pathname, search } = window.location;
      window.history.replaceState(window.history.state, "", pathname + search);
      window.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    // `anchors` respects each target's scroll-margin-top (clears the sticky header).
    const lenis = new Lenis({
      duration: 1.8,
      smoothWheel: true,
      anchors: true,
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
  }, [prefersReducedMotion]);

  return <>{children}</>;
}

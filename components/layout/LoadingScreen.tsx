"use client";

import { useEffect, useState } from "react";

import { useLoading } from "@/lib/LoadingContext";

export function LoadingScreen(): React.ReactElement {
  const { isLoading } = useLoading();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isLoading) {
      return;
    }

    const durationInMs = 1300;
    const start = performance.now();

    const intervalId = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const nextProgress = Math.min(
        100,
        Math.round((elapsed / durationInMs) * 100),
      );
      setProgress(nextProgress);
    }, 16);

    return () => window.clearInterval(intervalId);
  }, [isLoading]);

  if (!isLoading) return <></>;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--background)]">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-accent border-r-accent animate-spin" />
          <div
            className="absolute inset-0 rounded-full border-2 border-transparent border-b-accent opacity-50 animate-spin"
            style={{ animationDirection: "reverse" }}
          />
        </div>

        <p className="text-sm tracking-widest uppercase tabular-nums text-[var(--text-secondary)]">
          {progress}%
        </p>
      </div>
    </div>
  );
}

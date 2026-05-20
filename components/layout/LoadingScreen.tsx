"use client";

import { useLoading } from "@/lib/LoadingContext";

export function LoadingScreen(): React.ReactElement {
  const { isLoading } = useLoading();

  if (!isLoading) return <></>;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-accent border-r-accent animate-spin" />
          <div
            className="absolute inset-0 rounded-full border-2 border-transparent border-b-accent opacity-50 animate-spin"
            style={{ animationDirection: "reverse" }}
          />
        </div>

        <p className="text-sm text-gray-400 tracking-widest uppercase">
          Loading
        </p>
      </div>
    </div>
  );
}

"use client";

import { SmoothScrollProvider } from "@/components/animation/SmoothScrollProvider";
import { useLoading } from "@/lib/LoadingContext";

type AppContentGateProps = {
  children: React.ReactNode;
};

export function AppContentGate({
  children,
}: AppContentGateProps): React.ReactElement {
  const { isLoading } = useLoading();

  return (
    <div
      aria-hidden={isLoading}
      className={isLoading ? "pointer-events-none select-none" : undefined}
    >
      <SmoothScrollProvider>{children}</SmoothScrollProvider>
    </div>
  );
}

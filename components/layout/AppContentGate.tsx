"use client";

import { SmoothScrollProvider } from "@/components/animation/SmoothScrollProvider";
import { SITE_LOADER_ENABLED } from "@/lib/loading";
import { useLoading } from "@/lib/LoadingContext";

type AppContentGateProps = {
  children: React.ReactNode;
};

export function AppContentGate({
  children,
}: AppContentGateProps): React.ReactElement {
  const { isLoading } = useLoading();
  const isLoaderBlocking = SITE_LOADER_ENABLED && isLoading;

  return (
    <div
      aria-hidden={isLoaderBlocking}
      className={
        isLoaderBlocking ? "pointer-events-none select-none" : undefined
      }
    >
      <SmoothScrollProvider>{children}</SmoothScrollProvider>
    </div>
  );
}

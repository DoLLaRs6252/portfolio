"use client";

import { SmoothScrollProvider } from "@/components/animation/SmoothScrollProvider";
import { useLoading } from "@/lib/LoadingContext";

type AppContentGateProps = {
  children: React.ReactNode;
};

export function AppContentGate({
  children,
}: AppContentGateProps): React.ReactElement | null {
  const { isLoading } = useLoading();

  if (isLoading) {
    return null;
  }

  return <SmoothScrollProvider>{children}</SmoothScrollProvider>;
}

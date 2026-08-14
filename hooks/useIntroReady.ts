"use client";

import { useLoading } from "@/lib/LoadingContext";

export function useIntroReady(): boolean {
  const { isIntroReady } = useLoading();

  return isIntroReady;
}

"use client";

import { SITE_LOADER_ENABLED } from "@/lib/loading";
import { useLoading } from "@/lib/LoadingContext";

export function useIntroReady(): boolean {
  const { isLoading } = useLoading();

  return !SITE_LOADER_ENABLED || !isLoading;
}

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import { SITE_LOADER_ENABLED } from "@/lib/loading";

type LoadingContextValue = {
  isLoading: boolean;
  finishLoading: () => void;
};

type LoadingProviderProps = {
  children: React.ReactNode;
};

const LoadingContext = createContext<LoadingContextValue | undefined>(
  undefined,
);

export function LoadingProvider({
  children,
}: LoadingProviderProps): React.ReactElement {
  const [isLoading, setIsLoading] = useState(SITE_LOADER_ENABLED);

  const finishLoading = useCallback((): void => {
    setIsLoading(false);
  }, []);

  const value = useMemo(
    (): LoadingContextValue => ({
      isLoading,
      finishLoading,
    }),
    [finishLoading, isLoading],
  );

  return (
    <LoadingContext.Provider value={value}>{children}</LoadingContext.Provider>
  );
}

export function useLoading(): LoadingContextValue {
  const context = useContext(LoadingContext);

  if (!context) {
    throw new Error("useLoading must be used within LoadingProvider");
  }

  return context;
}

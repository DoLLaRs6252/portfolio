"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type LoadingContextType = {
  isLoading: boolean;
  assetsReady: boolean;
  progress: number;
  setProgress: (value: number) => void;
  finishLoading: () => void;
};

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export function LoadingProvider({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  const [isLoading, setIsLoading] = useState(true);
  const [assetsReady, setAssetsReady] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const markReady = (): void => {
      setAssetsReady(true);
    };

    if (document.readyState === "complete") {
      markReady();
      return;
    }

    window.addEventListener("load", markReady);
    return () => window.removeEventListener("load", markReady);
  }, []);

  const finishLoading = useCallback((): void => {
    setIsLoading(false);
  }, []);

  return (
    <LoadingContext.Provider
      value={{
        isLoading,
        assetsReady,
        progress,
        setProgress,
        finishLoading,
      }}
    >
      {children}
    </LoadingContext.Provider>
  );
}

export function useLoading(): LoadingContextType {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoading must be used within LoadingProvider");
  }
  return context;
}

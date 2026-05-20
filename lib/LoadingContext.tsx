"use client";

import { createContext, useContext, useEffect, useState } from "react";

type LoadingContextType = {
  isLoading: boolean;
  isPageReady: boolean;
};

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export function LoadingProvider({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  const [isLoading, setIsLoading] = useState(true);
  const [isPageReady, setIsPageReady] = useState(false);

  useEffect(() => {
    const handleLoadComplete = () => {
      setIsPageReady(true);
      setTimeout(() => {
        setIsLoading(false);
      }, 1300);
    };

    if (document.readyState === "complete") {
      handleLoadComplete();
    } else {
      window.addEventListener("load", handleLoadComplete);
      return () => window.removeEventListener("load", handleLoadComplete);
    }
  }, []);

  return (
    <LoadingContext.Provider value={{ isLoading, isPageReady }}>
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

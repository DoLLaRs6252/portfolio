"use client";

import { useSyncExternalStore } from "react";

function subscribe(onStoreChange: () => void): () => void {
  if (document.readyState === "complete") {
    return () => undefined;
  }

  window.addEventListener("load", onStoreChange);
  return () => window.removeEventListener("load", onStoreChange);
}

function getSnapshot(): boolean {
  return document.readyState === "complete";
}

function getServerSnapshot(): boolean {
  return false;
}

export function useDocumentReady(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

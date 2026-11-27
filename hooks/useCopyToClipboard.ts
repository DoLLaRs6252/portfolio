import { useCallback, useEffect, useRef, useState } from "react";

import { copyText } from "@/lib/clipboard";

export type CopyState = "idle" | "copied" | "failed";

type CopyToClipboard = {
  state: CopyState;
  copy: (text: string) => Promise<void>;
};

/** Copies text and reports the outcome, returning to "idle" after `resetAfterMs`. */
export function useCopyToClipboard(resetAfterMs = 2000): CopyToClipboard {
  const [state, setState] = useState<CopyState>("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    },
    [],
  );

  const copy = useCallback(
    async (text: string): Promise<void> => {
      try {
        await copyText(text);
        setState("copied");
      } catch {
        setState("failed");
      }

      if (resetTimer.current) clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setState("idle"), resetAfterMs);
    },
    [resetAfterMs],
  );

  return { state, copy };
}

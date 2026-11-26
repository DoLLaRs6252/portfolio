"use client";

import { openTerminal } from "@/hooks/useTerminalOpen";

type TerminalButtonProps = {
  className?: string;
};

export function TerminalButton({ className = "" }: TerminalButtonProps): React.ReactElement {
  return (
    <button
      type="button"
      onClick={openTerminal}
      aria-haspopup="dialog"
      aria-label="Open terminal"
      title="Open terminal ( ` )"
      className={`label-mono inline-flex h-7 items-center border border-dashed border-line px-2 text-ink transition-colors hover:border-accent hover:text-accent ${className}`}
    >
      &gt;_
    </button>
  );
}

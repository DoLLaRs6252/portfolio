"use client";

import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

type CopyEmailButtonProps = {
  email: string;
  label: string;
  copiedLabel: string;
  failedLabel: string;
};

function CopyIcon(): React.ReactElement {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-3.5">
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
      <path d="M10.5 5.5V3.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2" />
    </svg>
  );
}

function CheckIcon(): React.ReactElement {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-3.5">
      <path d="m3 8.5 3.2 3L13 4.5" />
    </svg>
  );
}

/** Copies the address for people without a mail app set up, with visible and announced feedback. */
export function CopyEmailButton({
  email,
  label,
  copiedLabel,
  failedLabel,
}: CopyEmailButtonProps): React.ReactElement {
  const { state, copy } = useCopyToClipboard();
  const text = state === "copied" ? copiedLabel : state === "failed" ? failedLabel : label;

  return (
    <>
      <button
        type="button"
        onClick={() => void copy(email)}
        className={`label-mono inline-flex h-11 items-center gap-2 rounded-full border px-5 transition-colors hover:border-accent hover:text-accent ${state === "copied" ? "border-accent text-accent" : "border-line"}`}
      >
        {state === "copied" ? <CheckIcon /> : <CopyIcon />}
        {text}
      </button>
      <span className="sr-only" aria-live="polite">
        {state === "copied"
          ? `${email} copied to clipboard`
          : state === "failed"
            ? "Copy failed — select the address manually"
            : ""}
      </span>
    </>
  );
}

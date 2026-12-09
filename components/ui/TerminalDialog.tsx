"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { useLockScroll } from "@/hooks/useLockScroll";
import {
  closeTerminal,
  openTerminal,
  useTerminalOpen,
} from "@/hooks/useTerminalOpen";
import {
  completeCommand,
  getTerminalProfile,
  nextHistoryIndex,
  runCommand,
  type TerminalLine,
} from "@/lib/terminal";

const PROMPT = "guest@varattaya:~$";
const WELCOME: TerminalLine[] = [
  { kind: "muted", text: 'Welcome. Type "help" to see what you can ask.' },
];

function isTypingTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

function OutputLine({ line }: { line: TerminalLine }): React.ReactElement {
  switch (line.kind) {
    case "command":
      return (
        <p>
          <span className="text-accent">{PROMPT}</span> {line.text}
        </p>
      );
    case "muted":
      return <p className="text-ink-muted">{line.text}</p>;
    case "error":
      return <p className="text-accent">{line.text}</p>;
    case "link": {
      // External links and downloads never replace the page (or close the terminal).
      const opensElsewhere = Boolean(line.download) || line.href.startsWith("http");
      return (
        <p>
          <a
            href={line.href}
            download={line.download || undefined}
            target={opensElsewhere ? "_blank" : undefined}
            rel={opensElsewhere ? "noopener noreferrer" : undefined}
            className="underline decoration-accent underline-offset-4 hover:text-accent"
          >
            {line.label}
          </a>
        </p>
      );
    }
    default:
      return <p>{line.text}</p>;
  }
}

type WindowButtonProps = {
  label: string;
  glyph: string;
  colorClass: string;
  onClick: () => void;
  pressed?: boolean;
};

/** macOS-style traffic light; glyphs appear when the group is hovered or focused. */
function WindowButton({
  label,
  glyph,
  colorClass,
  onClick,
  pressed,
}: WindowButtonProps): React.ReactElement {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      onClick={onClick}
      className={`relative flex size-3 items-center justify-center rounded-full text-[9px] leading-none font-bold text-black/55 before:absolute before:-inset-1.5 ${colorClass}`}
    >
      <span
        aria-hidden
        className="opacity-0 transition-opacity group-hover/lights:opacity-100 group-focus-within/lights:opacity-100"
      >
        {glyph}
      </span>
    </button>
  );
}

/**
 * A small fake shell (help, whoami, work, skills, contact, cv…). One instance per
 * page; open it from any ">_" button or with the backtick key.
 */
export function TerminalDialog(): React.ReactElement {
  const isOpen = useTerminalOpen();
  const profile = useMemo(() => getTerminalProfile(), []);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [lines, setLines] = useState<TerminalLine[]>(WELCOME);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  useLockScroll(isOpen);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    }
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  /** Red light and `exit`: end the session, like closing a terminal window. */
  const quit = (): void => {
    setLines(WELCOME);
    setInput("");
    setHistoryIndex(null);
    setIsExpanded(false);
    closeTerminal();
  };

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent): void => {
      if (event.key !== "`" || event.metaKey || event.ctrlKey || event.altKey)
        return;
      if (isTypingTarget(event.target)) return;
      event.preventDefault();
      openTerminal();
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    outputRef.current?.scrollTo({ top: outputRef.current.scrollHeight });
  }, [lines]);

  const submit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const result = runCommand(input, profile);
    if (input.trim()) setHistory((previous) => [...previous, input.trim()]);
    setHistoryIndex(null);
    setInput("");

    if (result.exit) {
      quit();
      return;
    }
    setLines((previous) =>
      result.clear
        ? []
        : [...previous, { kind: "command", text: input }, ...result.lines],
    );
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ): void => {
    if (event.key === "Tab") {
      const completion = completeCommand(input);
      if (completion) {
        event.preventDefault();
        setInput(completion);
      }
      return;
    }
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    if (history.length === 0) return;
    event.preventDefault();

    const nextIndex = nextHistoryIndex(
      historyIndex,
      history.length,
      event.key === "ArrowUp" ? "up" : "down",
    );
    setHistoryIndex(nextIndex);
    setInput(nextIndex === null ? "" : history[nextIndex]);
  };

  const handleBackdropClick = (
    event: React.MouseEvent<HTMLDialogElement>,
  ): void => {
    if (event.target === event.currentTarget) closeTerminal();
  };

  return (
    <dialog
      ref={dialogRef}
      data-tone="dark"
      data-lenis-prevent
      aria-label="Terminal"
      onClose={closeTerminal}
      onClick={handleBackdropClick}
      className={`m-auto overflow-hidden rounded-lg border border-line bg-surface p-0 font-mono text-[13px] leading-relaxed pointer-coarse:text-base text-ink shadow-2xl transition-[width] duration-300 backdrop:bg-espresso/60 backdrop:backdrop-blur-[2px] ${isExpanded ? "w-[min(64rem,calc(100vw-2rem))]" : "w-[min(40rem,calc(100vw-2rem))]"}`}
    >
      <div className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-dashed border-line px-4 py-2.5">
        <div className="group/lights flex items-center gap-2">
          <WindowButton
            label="Close terminal"
            glyph="×"
            colorClass="bg-[#ff5f57]"
            onClick={quit}
          />
          <WindowButton
            label="Minimize terminal"
            glyph="−"
            colorClass="bg-[#febc2e]"
            onClick={closeTerminal}
          />
          <WindowButton
            label={isExpanded ? "Restore terminal size" : "Expand terminal"}
            glyph="+"
            colorClass="bg-[#28c840]"
            pressed={isExpanded}
            onClick={() => setIsExpanded((expanded) => !expanded)}
          />
        </div>
        <p className="text-[11px] text-ink-muted">{PROMPT.replace("$", "")}</p>
      </div>
      <div
        className={`flex flex-col transition-[height] duration-300 ${isExpanded ? "h-[min(36rem,75dvh)]" : "h-[min(22rem,60dvh)]"}`}
      >
        <div
          ref={outputRef}
          role="log"
          aria-live="polite"
          onClick={() => inputRef.current?.focus()}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3 whitespace-pre-wrap"
        >
          {lines.map((line, index) => (
            <OutputLine key={index} line={line} />
          ))}
        </div>
        <form onSubmit={submit} className="flex gap-2 px-4 pb-3">
          <label htmlFor="terminal-input" className="shrink-0 text-accent">
            {PROMPT}
          </label>
          <input
            id="terminal-input"
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent caret-accent outline-none"
          />
        </form>
      </div>
    </dialog>
  );
}

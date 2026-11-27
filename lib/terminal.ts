import { resume, site } from "@/lib/site";

export type TerminalLine =
  | { kind: "command"; text: string }
  | { kind: "text"; text: string }
  | { kind: "muted"; text: string }
  | { kind: "error"; text: string }
  | { kind: "link"; label: string; href: string; download?: boolean };

export type CommandResult = {
  lines: TerminalLine[];
  clear?: boolean;
  exit?: boolean;
};

export type TerminalProfile = {
  name: string;
  headline: string;
  location: string;
  about: string;
  work: readonly { title: string; summary: string }[];
  skills: readonly { label: string; items: readonly string[] }[];
  email: string;
  socials: readonly { label: string; href: string }[];
  resume: { label: string; href: string } | null;
};

const COMMANDS: readonly (readonly [name: string, description: string])[] = [
  ["help", "list commands"],
  ["whoami", "who built this"],
  ["about", "short bio"],
  ["work", "selected projects"],
  ["skills", "stack by category"],
  ["contact", "email and socials"],
  ["cv", "download my CV"],
  ["clear", "clear the screen"],
  ["exit", "close the terminal"],
];

const ALIASES: Readonly<Record<string, string>> = {
  projects: "work",
  resume: "cv",
  quit: "exit",
  "?": "help",
};

export function getTerminalProfile(): TerminalProfile {
  return {
    name: site.name,
    headline: site.headline,
    location: site.location.city,
    about: site.about,
    work: site.work,
    skills: site.skillGroups,
    email: site.contactEmail,
    socials: site.socialLinks,
    resume,
  };
}

/** Completes a partial command when exactly one command starts with it. */
export function completeCommand(partial: string): string | null {
  const needle = partial.trim().toLowerCase();
  if (!needle) return null;
  const matches = COMMANDS.map(([name]) => name).filter((name) => name.startsWith(needle));
  return matches.length === 1 ? matches[0] : null;
}

export function runCommand(input: string, profile: TerminalProfile): CommandResult {
  const typed = input.trim().split(/\s+/)[0]?.toLowerCase() ?? "";
  const command = ALIASES[typed] ?? typed;

  switch (command) {
    case "":
      return { lines: [] };
    case "help":
      return {
        lines: COMMANDS.map(([name, description]) => ({
          kind: "text",
          text: `${name.padEnd(8)} ${description}`,
        })),
      };
    case "whoami":
      return {
        lines: [{ kind: "text", text: `${profile.name} — ${profile.headline}, ${profile.location}` }],
      };
    case "about":
      return { lines: [{ kind: "text", text: profile.about }] };
    case "ls":
      return {
        lines: [{ kind: "text", text: COMMANDS.slice(2, 7).map(([name]) => name).join("  ") }],
      };
    case "work":
      return {
        lines: profile.work.flatMap((item, index): TerminalLine[] => [
          { kind: "text", text: `${String(index + 1).padStart(2, "0")}  ${item.title}` },
          { kind: "muted", text: `    ${item.summary}` },
        ]),
      };
    case "skills":
      return {
        lines: profile.skills.map((group) => ({
          kind: "text",
          text: `${group.label.padEnd(11)} ${group.items.join(", ")}`,
        })),
      };
    case "contact":
      return {
        lines: [
          { kind: "link", label: profile.email, href: `mailto:${profile.email}` },
          ...profile.socials.map((link): TerminalLine => ({
            kind: "link",
            label: `${link.label} ↗`,
            href: link.href,
          })),
        ],
      };
    case "cv":
      return profile.resume
        ? {
            lines: [
              { kind: "link", label: `${profile.resume.label} ↓`, href: profile.resume.href, download: true },
            ],
          }
        : { lines: [{ kind: "muted", text: "No CV is published right now." }] };
    case "clear":
      return { lines: [], clear: true };
    case "exit":
      return { lines: [], exit: true };
    case "sudo":
      return { lines: [{ kind: "error", text: "Permission denied: this portfolio is read-only." }] };
    default:
      return { lines: [{ kind: "error", text: `command not found: ${typed}. Type "help".` }] };
  }
}

export type HistoryDirection = "up" | "down";

/**
 * Walks the command history like a shell: "up" moves to older entries and stops at
 * the oldest; "down" moves to newer ones and returns null (an empty prompt) past the newest.
 */
export function nextHistoryIndex(
  currentIndex: number | null,
  historyLength: number,
  direction: HistoryDirection,
): number | null {
  if (historyLength === 0) return null;
  if (direction === "up") return Math.max(0, (currentIndex ?? historyLength) - 1);
  if (currentIndex === null || currentIndex >= historyLength - 1) return null;
  return currentIndex + 1;
}

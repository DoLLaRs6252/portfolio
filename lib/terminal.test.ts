import { describe, expect, it } from "vitest";

import { completeCommand, runCommand, type TerminalProfile } from "@/lib/terminal";

const PROFILE: TerminalProfile = {
  name: "Ada Example",
  headline: "Software Developer",
  location: "Bangkok",
  about: "Builds things.",
  work: [{ title: "Project One", summary: "Does one thing." }],
  skills: [{ label: "Languages", items: ["TypeScript", "Go"] }],
  email: "ada@example.com",
  socials: [{ label: "GitHub", href: "https://github.com/example" }],
  resume: { label: "Download CV", href: "/cv.pdf" },
};

describe("runCommand", () => {
  it("answers whoami with name, headline, and city", () => {
    // Arrange / Act
    const result = runCommand("whoami", PROFILE);

    // Assert
    expect(result.lines).toEqual([
      { kind: "text", text: "Ada Example — Software Developer, Bangkok" },
    ]);
  });

  it("ignores case, surrounding spaces, and resolves aliases", () => {
    // Arrange / Act
    const projects = runCommand("  PROJECTS  ", PROFILE);

    // Assert
    expect(projects.lines[0]).toEqual({ kind: "text", text: "01  Project One" });
  });

  it("returns a download link for cv", () => {
    // Arrange / Act
    const result = runCommand("cv", PROFILE);

    // Assert
    expect(result.lines).toEqual([
      { kind: "link", label: "Download CV ↓", href: "/cv.pdf", download: true },
    ]);
  });

  it("flags clear and exit instead of printing", () => {
    // Arrange / Act
    const clear = runCommand("clear", PROFILE);
    const exit = runCommand("exit", PROFILE);

    // Assert
    expect(clear).toEqual({ lines: [], clear: true });
    expect(exit).toEqual({ lines: [], exit: true });
  });

  it("reports unknown commands with a hint", () => {
    // Arrange / Act
    const result = runCommand("rm -rf /", PROFILE);

    // Assert
    expect(result.lines).toEqual([
      { kind: "error", text: 'command not found: rm. Type "help".' },
    ]);
  });
});

describe("completeCommand", () => {
  it("completes a unique prefix and refuses an ambiguous one", () => {
    // Arrange / Act
    const unique = completeCommand("wh");
    const ambiguous = completeCommand("c");

    // Assert
    expect(unique).toBe("whoami");
    expect(ambiguous).toBeNull();
  });
});

"use client";

import { useMemo } from "react";

type TextRevealProps = {
  text: string;
  className?: string;
};

export function CharacterTextReveal({
  text,
  className,
}: TextRevealProps): React.ReactElement {
  const lines = useMemo(() => text.split("\n"), [text]);

  return (
    <div className={`flex flex-col ${className ?? ""}`}>
      {lines.map((line, lineIndex) => (
        <div key={lineIndex} className="flex flex-nowrap">
          {line.split("").map((character, charIndex) => (
            <span
              key={`${lineIndex}-${charIndex}`}
              className="inline-block overflow-hidden"
            >
              <span className="reveal-char inline-block whitespace-pre will-change-transform">
                {character}
              </span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

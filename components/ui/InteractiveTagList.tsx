"use client";

import { useRef } from "react";

import { TagList } from "@/components/ui/TagList";
import { useScrambleOnScroll } from "@/hooks/useScrambleOnScroll";
import { useSpringDrag } from "@/hooks/useSpringDrag";

type InteractiveTagListProps = {
  items: readonly string[];
};

/** Tag list whose tags decode in on scroll and can be dragged (they spring back). */
export function InteractiveTagList({
  items,
}: InteractiveTagListProps): React.ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);
  useScrambleOnScroll(containerRef, { selector: "[data-tag]" });
  useSpringDrag(containerRef, {
    selector: "[data-tag]",
    raiseSelector: "[data-skill-row]",
  });

  return (
    <div
      ref={containerRef}
      className="[&_[data-tag]]:transition-colors [&_[data-tag]:hover]:border-accent [&_[data-tag]:hover]:text-accent"
    >
      <TagList items={items} />
    </div>
  );
}

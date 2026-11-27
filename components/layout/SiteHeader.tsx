"use client";

import { BrandMark } from "@/components/ui/BrandMark";
import { LocalClock } from "@/components/ui/LocalClock";
import { TerminalButton } from "@/components/ui/TerminalButton";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrolledPast } from "@/hooks/useScrolledPast";
import { sectionIds, sectionNav, site } from "@/lib/site";

const HERO_EXIT_RATIO = 0.9;

export function SiteHeader(): React.ReactElement {
  const isVisible = useScrolledPast(HERO_EXIT_RATIO);
  const activeId = useActiveSection(sectionIds);

  return (
    <header
      inert={!isVisible}
      className={`fixed inset-x-0 top-0 z-40 border-b border-dashed border-line bg-surface transition-transform duration-500 ease-out ${isVisible ? "translate-y-0" : "-translate-y-full"}`}
    >
      <div className="flex h-14 items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-ink"
        >
          <BrandMark className="h-4 w-4" />
          {site.firstName}
        </a>
        <div className="hidden lg:block">
          <LocalClock className="text-ink-muted" />
        </div>
        <div className="flex items-center gap-6">
          <nav
            aria-label="Sections"
            className="label-mono flex gap-6 text-ink-muted"
          >
            {sectionNav.map((item) => {
              const isActive = item.href === `#${activeId}`;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`transition-colors hover:text-accent ${isActive ? "text-accent" : ""} ${item.href === "#contact" ? "" : "hidden md:inline"}`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <TerminalButton />
        </div>
      </div>
    </header>
  );
}

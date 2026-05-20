import Link from "next/link";

import { sectionNav, site } from "@/lib/site";

export function SiteHeader(): React.ReactElement {
  return (
    <header className="border-b border-border-default">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-6 sm:px-8">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-foreground"
        >
          {site.name}
        </Link>
        <nav className="flex gap-6 text-sm text-text-secondary">
          {sectionNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

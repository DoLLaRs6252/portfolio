import type { Metadata } from "next";
import Link from "next/link";

import { BrandMark } from "@/components/ui/BrandMark";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: site.notFoundTitle,
};

export default function NotFound(): React.ReactElement {
  return (
    <main
      data-tone="dark"
      className="flex min-h-dvh flex-col justify-between bg-surface px-5 py-8 text-ink sm:px-8 lg:px-12"
    >
      <Link
        href="/"
        aria-label={site.notFoundCta}
        className="inline-flex w-fit text-ink transition-colors hover:text-accent"
      >
        <BrandMark className="h-6 w-6" />
      </Link>

      <div>
        <p className="section-eyebrow">(404) {site.notFoundTitle}</p>
        <h1 className="contact-display mt-6">404</h1>
        <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-muted">
          {site.notFoundLead}
        </p>
        <Link
          href="/"
          className="mt-10 inline-block text-xl font-semibold tracking-tight underline decoration-accent decoration-2 underline-offset-[0.2em] transition-colors hover:text-accent sm:text-2xl"
        >
          {site.notFoundCta} ↗
        </Link>
      </div>
    </main>
  );
}

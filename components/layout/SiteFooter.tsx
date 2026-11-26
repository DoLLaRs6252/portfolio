import { site } from "@/lib/site";

export function SiteFooter(): React.ReactElement {
  const year = new Date().getFullYear();

  return (
    <footer
      data-tone="dark"
      className="bg-surface px-5 pb-8 text-ink sm:px-8 lg:px-12"
    >
      <div className="flex flex-col gap-4 border-t border-line pt-6 text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.name}
        </p>
        <a href="#top" className="transition-colors hover:text-accent">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

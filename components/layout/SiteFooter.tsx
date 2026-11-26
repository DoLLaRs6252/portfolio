import { site } from "@/lib/site";

export function SiteFooter(): React.ReactElement {
  const year = new Date().getFullYear();

  return (
    <footer
      data-tone="dark"
      className="glow-surface bg-surface px-5 pb-8 text-ink sm:px-8 lg:px-12"
    >
      <div className="label-mono flex flex-col gap-4 border-t border-dashed border-line pt-6 text-ink-muted sm:flex-row sm:items-center sm:justify-between">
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

import { site } from "@/lib/site";

export function SiteFooter(): React.ReactElement {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{ borderTop: "1px solid var(--border-default)" }}
      className="py-8"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          © {year} {site.name}
        </p>
        <ul className="flex flex-wrap gap-4 text-sm">
          {site.socialLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

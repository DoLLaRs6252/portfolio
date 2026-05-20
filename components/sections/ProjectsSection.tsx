import { site } from "@/lib/site";

export function ProjectsSection(): React.ReactElement {
  return (
    <section
      id="work"
      className="min-h-screen scroll-mt-14 py-16 sm:py-20"
      style={{
        borderBottom: '1px solid var(--border-default)',
      }}
    >
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            {site.projectsTitle}
          </h2>
        </div>
        <div className="mt-8">
          <ul className="flex flex-col gap-6">
            {site.featuredLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-lg p-5 transition-colors"
                  style={{
                    border: '1px solid var(--border-default)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-hover)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <span className="font-medium text-foreground group-hover:underline">
                    {item.label}
                  </span>
                  <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {item.description}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
      </div>
    </section>
  );
}

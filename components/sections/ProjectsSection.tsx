import { site } from "@/lib/site";

export function ProjectsSection(): React.ReactElement {
  return (
    <section
      id="work"
      className="min-h-screen scroll-mt-14 border-b border-border-default py-16 sm:py-20"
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
                  className="group block rounded-lg border border-border-default p-5 transition-colors hover:bg-bg-hover"
                >
                  <span className="font-medium text-foreground group-hover:underline">
                    {item.label}
                  </span>
                  <p className="mt-1 text-sm text-text-secondary">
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
import { ScrollReveal } from "@/components/animation/ScrollReveal";
import { site } from "@/lib/site";
import { FadeReveal } from "../animation/FadeReveal";

export function ProjectsSection(): React.ReactElement {
  return (
    <section
      id="work"
      className="min-h-screen scroll-mt-14 border-b border-black/8 py-16 dark:border-white/15 sm:py-20"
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
                  className="group block rounded-lg border border-black/8 p-5 transition-colors hover:bg-black/4 dark:border-white/15 dark:hover:bg-white/6"
                >
                  <span className="font-medium text-foreground group-hover:underline">
                    {item.label}
                  </span>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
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

import { FadeInOnScroll } from "@/components/animation/FadeInOnScroll";
import { CharacterTextReveal } from "@/components/animation/CharacterTextReveal";

import { sectionNav, site } from "@/lib/site";

export function HeroSection(): React.ReactElement {
  return (
    <section className="h-screen w-full overflow-x-clip">
      <div className="flex h-full w-full flex-col overflow-x-clip">
        <div className=" flex h-[60%] flex-col bg-primary px-5 pt-6 sm:px-8 sm:pt-8 lg:px-10">
          <FadeInOnScroll
            delay={0.05}
            className="sm:block sm:right-8 sm:top-8 lg:right-10"
          >
            <nav className="flex flex-col items-end gap-1 text-[10px] font-medium uppercase tracking-[0.22em] text-text-secondary">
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
          </FadeInOnScroll>

          <div className="mt-auto flex flex-col gap-8 sm:mt-12 lg:flex-row lg:items-start lg:justify-between">
            <FadeInOnScroll delay={0.12} className="lg:w-[45%]">
              <p className="text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[3rem]">
               {site.headline}
              </p>
            </FadeInOnScroll>
          </div>

          <div className="mt-10 mb-16 flex items-end">
            <CharacterTextReveal
              text={site.firstName}
              className="hero-display text-foreground"
              delay={0.34}
            />
          </div>
        </div>

        <div className="flex h-[40%] items-start bg-secondary px-5 sm:px-8 lg:px-10">
          <CharacterTextReveal
            text={site.lastName}
            className="hero-display hero-display-last pt-6 text-text-light sm:pt-8"
            delay={0.38}
          />
        </div>
      </div>
    </section>
  );
}

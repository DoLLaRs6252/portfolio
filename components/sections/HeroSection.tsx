import { CharacterTextReveal } from "@/components/animation/CharacterTextReveal";
import { FadeInOnScroll } from "@/components/animation/FadeInOnScroll";
import { sectionNav, site } from "@/lib/site";

function BrandMark({
  className,
}: {
  className?: string;
}): React.ReactElement {
  return (
    <svg
      aria-hidden
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
    >
      <path d="M16 2.5 18.4 11.2 27.5 9.2 20.8 15.2 27.5 21.2 18.4 19.2 16 27.9 13.6 19.2 4.5 21.2 11.2 15.2 4.5 9.2 13.6 11.2Z" />
    </svg>
  );
}

export function HeroSection(): React.ReactElement {
  return (
    <section className="relative h-dvh w-full overflow-x-clip bg-primary">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-primary"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-secondary"
      />

      {/* Cream half: nav, copy, first name */}
      <div className="relative z-10 flex h-1/2 flex-col px-5 pt-6 sm:px-8 sm:pt-8 lg:px-12">
        <div className="flex items-start justify-between gap-6">
          <FadeInOnScroll delay={0.04}>
            <a
              href="#about"
              aria-label="Go to about"
              className="inline-flex text-foreground transition-opacity hover:opacity-70"
            >
              <BrandMark className="h-5 w-5 sm:h-6 sm:w-6" />
            </a>
          </FadeInOnScroll>

          <FadeInOnScroll delay={0.08}>
            <nav className="flex flex-wrap justify-end gap-x-5 gap-y-2 text-[11px] font-medium uppercase tracking-[0.2em] text-text-secondary sm:gap-x-7">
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
        </div>

        <div className="mt-8 grid max-w-6xl gap-6 sm:mt-10 lg:grid-cols-2 lg:gap-20">
          <FadeInOnScroll delay={0.12}>
            <h1 className="max-w-md text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
              {site.headline}
            </h1>
          </FadeInOnScroll>

          <FadeInOnScroll delay={0.18}>
            <p className="max-w-md text-sm leading-relaxed text-text-secondary sm:text-base lg:ml-auto lg:text-right">
              {site.heroLead}
            </p>
          </FadeInOnScroll>
        </div>

        <div className="mt-auto pb-4 sm:pb-5">
          <CharacterTextReveal
            text={site.firstName}
            className="hero-display items-start text-foreground"
            delay={0.28}
          />
        </div>
      </div>

      {/* Black half: last name + mark */}
      <div className="relative z-10 flex h-1/2 flex-col px-5 pt-4 sm:px-8 sm:pt-5 lg:px-12">
        <CharacterTextReveal
          text={site.lastName}
          className="hero-display hero-display-last items-start text-text-light"
          delay={0.34}
        />

        <div
          aria-hidden
          className="pointer-events-none mt-auto flex justify-center pb-8 sm:pb-10"
        >
          <BrandMark className="h-7 w-7 text-text-light sm:h-8 sm:w-8" />
        </div>
      </div>
    </section>
  );
}

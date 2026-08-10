import { FadeInOnScroll } from "@/components/animation/FadeInOnScroll";
import { AnimatedTitleReveal } from "@/components/animation/AnimatedTitleReveal";
import { site } from "@/lib/site";

export function ContactSection(): React.ReactElement {
  const mailto = `mailto:${site.contactEmail}`;

  return (
    <section
      id="contact"
      className="scroll-mt-14 bg-primary py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <h2 className="text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          <AnimatedTitleReveal text={site.contactTitle} />
        </h2>
        <FadeInOnScroll delay={0.08} className="mt-8 max-w-xl">
          <p className="text-lg leading-relaxed text-text-secondary sm:text-xl">
            {site.contactLead}
          </p>
        </FadeInOnScroll>
        <FadeInOnScroll delay={0.14} className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
          <a
            href={mailto}
            className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            {site.contactCtaLabel}
          </a>
          <ul className="flex flex-wrap gap-4 text-sm">
            {site.socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-text-secondary underline-offset-4 hover:text-foreground hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </FadeInOnScroll>
      </div>
    </section>
  );
}

import { ScrollReveal } from "@/components/animation/ScrollReveal";
import { site } from "@/lib/site";

export function ContactSection(): React.ReactElement {
  const mailto = `mailto:${site.contactEmail}`;

  return (
    <section id="contact" className=" min-h-screen scroll-mt-14 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          {site.contactTitle}
        </h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {site.contactLead}
        </p>
        <a
          href={mailto}
          className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:opacity-90"
        >
          {site.contactCtaLabel}
        </a>
      </div>
    </section>
  );
}

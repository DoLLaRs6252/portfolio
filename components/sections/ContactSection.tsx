import { CursorWaveText } from "@/components/animation/CursorWaveText";
import { FadeInOnScroll } from "@/components/animation/FadeInOnScroll";
import { Magnetic } from "@/components/animation/Magnetic";
import { BlueprintMarks } from "@/components/ui/BlueprintMarks";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { getSectionIndex, resume, site } from "@/lib/site";

export function ContactSection(): React.ReactElement {
  return (
    <section
      id="contact"
      data-tone="dark"
      aria-labelledby="contact-title"
      className="glow-surface relative scroll-mt-14 bg-surface px-5 pt-24 pb-16 text-ink sm:px-8 sm:pt-32 lg:px-12"
    >
      <BlueprintMarks />
      <p className="section-eyebrow">
        ({getSectionIndex("contact")}) {site.contactTitle}
      </p>

      <FadeInOnScroll className="mt-6">
        <h2 id="contact-title" className="contact-display">
          <CursorWaveText text={site.contactHeadline} />
        </h2>
      </FadeInOnScroll>

      <FadeInOnScroll
        delay={0.1}
        className="mt-14 grid gap-10 border-t border-dashed border-line pt-10 lg:grid-cols-12 lg:gap-8"
      >
        <p className="max-w-md text-lg leading-relaxed text-ink-muted lg:col-span-5">
          {site.contactLead}
        </p>

        <div className="flex flex-col gap-6 lg:col-span-7 lg:items-end">
          <a
            href={`mailto:${site.contactEmail}`}
            className="text-xl font-semibold tracking-tight break-all underline decoration-accent decoration-2 underline-offset-[0.2em] transition-colors hover:text-accent sm:text-3xl lg:text-4xl"
          >
            {site.contactEmail}
          </a>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Magnetic className="w-fit">
              <CopyEmailButton
                email={site.contactEmail}
                label={site.contactCopyLabel}
                copiedLabel={site.contactCopiedLabel}
                failedLabel={site.contactCopyFailedLabel}
              />
            </Magnetic>
            {resume ? (
              <Magnetic className="w-fit">
                <a
                  href={resume.href}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label-mono inline-flex h-11 items-center rounded-full border border-line px-5 transition-colors hover:border-accent hover:text-accent"
                >
                  {resume.label} ↓
                </a>
              </Magnetic>
            ) : null}
          </div>
          <ul className="label-mono flex flex-wrap gap-6 text-ink-muted">
            {site.socialLinks.map((link) => (
              <li key={link.label}>
                <Magnetic strength={0.5}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-2 transition-colors hover:text-accent"
                  >
                    {link.label} ↗
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>
        </div>
      </FadeInOnScroll>
    </section>
  );
}

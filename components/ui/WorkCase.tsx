import { Magnetic } from "@/components/animation/Magnetic";
import { TagList } from "@/components/ui/TagList";
import { WorkScreensButton } from "@/components/ui/WorkScreensButton";
import type { WorkItem } from "@/lib/site";

type WorkCaseProps = {
  index: number;
  item: WorkItem;
};

export function WorkCase({ index, item }: WorkCaseProps): React.ReactElement {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="grid gap-4 border-t border-dashed border-line py-10 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-6">
      <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:pt-3">
        <p className="label-mono text-accent">{number}</p>
        {/* Reading line: filled by ScrollProgressLines as this card scrolls past. */}
        <span aria-hidden className="relative mt-1 hidden w-0.5 flex-1 bg-line sm:block">
          <span data-card-progress className="absolute inset-0 origin-top bg-accent" />
        </span>
      </div>
      <div>
        <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {item.href ? (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {item.title}
            </a>
          ) : (
            item.title
          )}
        </h3>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
          {item.summary}
        </p>
        <ul className="mt-6 flex max-w-2xl flex-col gap-2.5 text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
          {item.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3">
              <span aria-hidden className="text-line">
                —
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <TagList items={item.stack} />
          {item.images?.length ? (
            <Magnetic strength={0.3}>
              <WorkScreensButton
                projectTitle={item.title}
                images={item.images}
                note={item.imagesNote}
              />
            </Magnetic>
          ) : null}
        </div>
      </div>
    </article>
  );
}

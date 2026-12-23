import { TagList } from "@/components/ui/TagList";
import { WorkArchitecture } from "@/components/ui/WorkArchitecture";
import { WorkPreview } from "@/components/ui/WorkPreview";
import { getWorkAnchorId, type WorkItem } from "@/lib/site";

type WorkCaseProps = {
  index: number;
  item: WorkItem;
};

export function WorkCase({ index, item }: WorkCaseProps): React.ReactElement {
  const number = String(index + 1).padStart(2, "0");
  const visualFirst = index % 2 === 0;
  const visual = item.images?.length ? (
    <WorkPreview
      projectTitle={item.title}
      images={item.images}
      note={item.imagesNote}
    />
  ) : item.architecture ? (
    <WorkArchitecture kind={item.architecture} title={item.title} />
  ) : null;

  return (
    <article
      id={getWorkAnchorId(item.id)}
      className="scroll-mt-20 border-t border-dashed border-line py-12 sm:py-16"
    >
      <div
        className={`grid items-start gap-8 lg:grid-cols-2 lg:gap-12 ${visualFirst ? "" : "lg:[&>*:first-child]:order-2"}`}
      >
        <div className="min-w-0">{visual}</div>
        <div className="min-w-0">
          <p className="label-mono text-accent">{number}</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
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
          <div className="mt-6">
            <TagList items={item.stack} />
          </div>
        </div>
      </div>
    </article>
  );
}

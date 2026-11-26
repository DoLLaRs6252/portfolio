type TimelineRowProps = {
  period: string;
  title: string;
  subtitle: string;
  /** Optional element pinned to the row's left edge, e.g. a timeline dot. */
  marker?: React.ReactNode;
  /** Optional short label after the title, e.g. "HEAD" for the current role. */
  badge?: string;
};

export function TimelineRow({
  period,
  title,
  subtitle,
  marker,
  badge,
}: TimelineRowProps): React.ReactElement {
  return (
    <article className="relative grid gap-2 border-t border-dashed border-line py-6 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8 sm:py-7">
      {marker}
      <p className="label-mono text-ink-muted sm:pt-2">
        {period}
      </p>
      <div>
        <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
          {title}
          {badge ? (
            <span className="label-mono ml-3 inline-block rounded-sm border border-accent px-1.5 py-0.5 align-middle text-[10px] leading-none text-accent">
              {badge}
            </span>
          ) : null}
        </h3>
        <p className="mt-1 text-sm text-ink-muted sm:text-base">{subtitle}</p>
      </div>
    </article>
  );
}

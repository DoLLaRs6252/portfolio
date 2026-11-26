type TimelineRowProps = {
  period: string;
  title: string;
  subtitle: string;
};

export function TimelineRow({
  period,
  title,
  subtitle,
}: TimelineRowProps): React.ReactElement {
  return (
    <article className="grid gap-2 border-t border-dashed border-line py-6 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8 sm:py-7">
      <p className="label-mono text-ink-muted sm:pt-2">
        {period}
      </p>
      <div>
        <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
          {title}
        </h3>
        <p className="mt-1 text-sm text-ink-muted sm:text-base">{subtitle}</p>
      </div>
    </article>
  );
}

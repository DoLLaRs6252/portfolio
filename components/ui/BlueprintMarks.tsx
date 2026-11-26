const MARK =
  "pointer-events-none absolute hidden -translate-x-1/2 font-mono text-sm leading-none text-ink-muted/70 md:block";

/**
 * Registration "+" marks at the four corners of a section's padded area, for a
 * blueprint feel. The parent must be `relative`.
 */
export function BlueprintMarks(): React.ReactElement {
  return (
    <div aria-hidden>
      <span className={`${MARK} top-10 left-8 lg:left-12`}>+</span>
      <span className={`${MARK} top-10 left-[calc(100%-2rem)] lg:left-[calc(100%-3rem)]`}>+</span>
      <span className={`${MARK} bottom-10 left-8 lg:left-12`}>+</span>
      <span className={`${MARK} bottom-10 left-[calc(100%-2rem)] lg:left-[calc(100%-3rem)]`}>+</span>
    </div>
  );
}

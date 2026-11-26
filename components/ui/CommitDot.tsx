type CommitDotProps = {
  /** The ongoing role: pulses like a live status light. */
  current?: boolean;
};

/**
 * A "commit" on the experience timeline. Sits on CommitTimeline's rail (its left edge
 * lines up with the rail) and turns accent once the drawn line reaches it.
 */
export function CommitDot({ current = false }: CommitDotProps): React.ReactElement {
  return (
    <span
      aria-hidden
      data-commit-dot
      className="absolute top-[26px] -left-7 flex size-[11px] items-center justify-center rounded-full border border-line bg-surface transition-colors duration-300 sm:top-[38px] sm:-left-10 [&.is-active]:border-accent [&.is-active]:bg-accent"
    >
      {current ? (
        <span className="absolute inline-flex size-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
      ) : null}
    </span>
  );
}

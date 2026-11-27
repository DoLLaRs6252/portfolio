"use client";

import { useClock } from "@/hooks/useClock";
import { formatClock } from "@/lib/clock";
import { site } from "@/lib/site";

type LocalClockProps = {
  className?: string;
};

/** "● BANGKOK 14:32:05 ICT" — live local time with a pulsing dot. */
export function LocalClock({ className = "" }: LocalClockProps): React.ReactElement {
  const now = useClock();
  const { city, timeZone, zoneLabel } = site.location;
  const time = now === null ? "--:--:--" : formatClock(new Date(now), timeZone);

  return (
    <p className={`label-mono inline-flex items-center gap-2 ${className}`}>
      <span aria-hidden className="relative flex size-1.5">
        <span className="absolute inline-flex size-full motion-safe:animate-ping rounded-full bg-accent opacity-60" />
        <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
      </span>
      <span>{city}</span>
      <span className="tabular-nums">{time}</span>
      <span>{zoneLabel}</span>
    </p>
  );
}

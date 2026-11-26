/** True for a period that is still running, e.g. "Oct 2026 – Present". */
export function isOngoingPeriod(period: string): boolean {
  return /\bpresent\b/i.test(period);
}

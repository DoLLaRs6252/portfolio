/** True for an unmodified primary (left) click — not ctrl/meta/middle/aux. */
export function isPlainLeftClick(event: MouseEvent): boolean {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

/**
 * The element id a link points to on the current page ("#work" → "work"), or null
 * when the link leaves the page, has no fragment, or is a bare "#".
 */
export function getInPageTargetId(
  linkHref: string,
  currentHref: string,
): string | null {
  let current: URL;
  let link: URL;
  try {
    current = new URL(currentHref);
    link = new URL(linkHref, current);
  } catch {
    return null;
  }

  const samePage =
    link.origin === current.origin &&
    link.pathname === current.pathname &&
    link.search === current.search;
  const id = decodeURIComponent(link.hash.slice(1));

  return samePage && id ? id : null;
}

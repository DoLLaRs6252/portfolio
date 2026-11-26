export const SITE_LOADER_ENABLED = true;

const INTRO_SEEN_KEY = "portfolio:intro-seen";

/** True when the loader already played in this browser session. */
export function hasSeenIntro(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

export function markIntroSeen(): void {
  try {
    window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
  } catch {
    // Storage can be blocked (private mode); the loader simply plays again.
  }
}

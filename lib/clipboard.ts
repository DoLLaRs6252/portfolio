/**
 * Copies text to the clipboard, or throws if the browser allows neither way.
 *
 * The async Clipboard API is missing on plain-http pages (such as a phone opening the
 * dev server by its LAN address) and is often blocked in in-app browsers and embedded
 * webviews, so those fall back to selecting a hidden textarea and `execCommand("copy")`.
 */
export async function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Blocked by a permissions policy or the browser; try the legacy path below.
    }
  }

  if (!copyBySelection(text)) {
    throw new Error("Copying to the clipboard is not allowed here");
  }
}

function copyBySelection(text: string): boolean {
  const previousFocus =
    document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const textarea = document.createElement("textarea");
  textarea.value = text;
  // Read-only keeps the mobile keyboard down; fixed at the viewport origin keeps the
  // page from scrolling to it; 16px stops iOS from zooming in on focus.
  textarea.readOnly = true;
  textarea.setAttribute("aria-hidden", "true");
  Object.assign(textarea.style, {
    position: "fixed",
    top: "0",
    left: "0",
    opacity: "0",
    fontSize: "16px",
    pointerEvents: "none",
  });

  document.body.append(textarea);
  textarea.focus({ preventScroll: true });
  textarea.select();
  textarea.setSelectionRange(0, text.length);

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }

  textarea.remove();
  previousFocus?.focus({ preventScroll: true });
  return copied;
}

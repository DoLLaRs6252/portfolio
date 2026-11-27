"use client";

import { Magnetic } from "@/components/animation/Magnetic";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { useLightbox } from "@/hooks/useLightbox";
import type { WorkImage } from "@/lib/site";

type WorkScreensButtonProps = {
  projectTitle: string;
  images: readonly WorkImage[];
  note?: string;
};

/** Compact "View screens" pill: signals a project has images and opens them on demand. */
export function WorkScreensButton({
  projectTitle,
  images,
  note,
}: WorkScreensButtonProps): React.ReactElement {
  const lightbox = useLightbox(images.length);
  const label = images.length > 1 ? "View screens" : "View screen";

  return (
    <>
      {/* Only the pill is magnetic; the lightbox stays outside so pointer moves inside it don't drift the button. */}
      <Magnetic strength={0.3}>
        <button
          type="button"
          onClick={() => lightbox.open(0)}
          aria-label={`${label} of ${projectTitle} (${images.length})`}
          aria-haspopup="dialog"
          className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 text-sm transition-colors hover:border-accent hover:text-accent"
        >
          <svg
            aria-hidden
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="size-4 text-accent"
          >
            <rect x="2.5" y="3.5" width="15" height="13" rx="2" />
            <circle cx="7.5" cy="8" r="1.5" />
            <path d="m2.5 14 4.5-4 3.5 3 2.5-2 4.5 4" />
          </svg>
          <span>
            {label}
            {images.length > 1 ? (
              <span className="ml-1.5 tabular-nums text-ink-muted group-hover:text-accent">
                · {images.length}
              </span>
            ) : null}
          </span>
          <span
            aria-hidden
            className="transition-transform group-hover:translate-x-0.5"
          >
            →
          </span>
        </button>
      </Magnetic>
      <ImageLightbox images={images} controls={lightbox} note={note} />
    </>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import type { LightboxControls } from "@/hooks/useLightbox";
import { useLockScroll } from "@/hooks/useLockScroll";
import type { WorkImage } from "@/lib/site";

type ImageLightboxProps = {
  images: readonly WorkImage[];
  controls: LightboxControls;
  /** Extra line under every image, e.g. a confidentiality note. */
  note?: string;
};

const CONTROL_BUTTON =
  "size-11 items-center justify-center rounded-full border border-line text-lg text-ink transition-colors hover:border-accent hover:text-accent";

/**
 * Native <dialog> renders in the top layer, so GSAP transforms on ancestors cannot clip it,
 * and it brings Escape-to-close plus focus containment for free.
 */
export function ImageLightbox({
  images,
  controls,
  note,
}: ImageLightboxProps): React.ReactElement {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { activeIndex, close, showNext, showPrevious } = controls;
  const isOpen = activeIndex !== null;
  const image = isOpen ? images[activeIndex] : null;
  const hasMany = images.length > 1;
  useLockScroll(isOpen);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLDialogElement>,
  ): void => {
    if (!hasMany) return;
    if (event.key === "ArrowRight") showNext();
    if (event.key === "ArrowLeft") showPrevious();
  };

  const handleBackdropClick = (event: React.MouseEvent<HTMLElement>): void => {
    if (event.target === event.currentTarget) close();
  };

  return (
    <dialog
      ref={dialogRef}
      data-tone="dark"
      data-lenis-prevent
      aria-label="Project image viewer"
      onClose={close}
      onKeyDown={handleKeyDown}
      onClick={handleBackdropClick}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-surface p-0 text-ink backdrop:bg-transparent"
    >
      {image ? (
        <div
          className="flex h-full flex-col items-center gap-4 px-4 pt-20 pb-6 sm:px-24 sm:pb-10"
          onClick={handleBackdropClick}
        >
          <div className="relative min-h-0 w-full flex-1">
            <Image
              key={image.src.src}
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 640px) 85vw, 100vw"
              className="object-contain"
            />
          </div>
          <p className="max-w-2xl text-center text-sm text-ink-muted">
            {hasMany ? (
              <span className="mr-2 tabular-nums text-accent">
                {(activeIndex ?? 0) + 1} / {images.length}
              </span>
            ) : null}
            {image.alt}
            {note ? (
              <span className="mt-1 block text-xs opacity-70">{note}</span>
            ) : null}
          </p>
          {hasMany ? (
            <div className="flex gap-4 sm:hidden">
              <PreviousButton onClick={showPrevious} className="flex" />
              <NextButton onClick={showNext} className="flex" />
            </div>
          ) : null}
        </div>
      ) : null}

      <button
        type="button"
        onClick={close}
        autoFocus
        aria-label="Close image viewer"
        className={`absolute top-[calc(1rem+env(safe-area-inset-top))] right-[calc(1rem+env(safe-area-inset-right))] flex ${CONTROL_BUTTON}`}
      >
        ×
      </button>
      {hasMany ? (
        <>
          <PreviousButton
            onClick={showPrevious}
            className="absolute top-1/2 left-5 hidden -translate-y-1/2 sm:flex"
          />
          <NextButton
            onClick={showNext}
            className="absolute top-1/2 right-5 hidden -translate-y-1/2 sm:flex"
          />
        </>
      ) : null}
    </dialog>
  );
}

type StepButtonProps = {
  onClick: () => void;
  className?: string;
};

function PreviousButton({
  onClick,
  className = "",
}: StepButtonProps): React.ReactElement {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Previous image"
      className={`${CONTROL_BUTTON} ${className}`}
    >
      ←
    </button>
  );
}

function NextButton({
  onClick,
  className = "",
}: StepButtonProps): React.ReactElement {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Next image"
      className={`${CONTROL_BUTTON} ${className}`}
    >
      →
    </button>
  );
}

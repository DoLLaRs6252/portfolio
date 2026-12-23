"use client";

import Image from "next/image";

import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { useLightbox } from "@/hooks/useLightbox";
import type { WorkImage } from "@/lib/site";

type WorkPreviewProps = {
  projectTitle: string;
  images: readonly WorkImage[];
  note?: string;
};

/** Inline screenshots that open the existing project lightbox. */
export function WorkPreview({
  projectTitle,
  images,
  note,
}: WorkPreviewProps): React.ReactElement | null {
  const lightbox = useLightbox(images.length);
  const [primary, ...rest] = images;

  if (!primary) {
    return null;
  }

  return (
    <>
      <div className="flex flex-col gap-2">
        <PreviewButton
          image={primary}
          projectTitle={projectTitle}
          index={0}
          featured
          onOpen={lightbox.open}
        />
        {rest.length > 0 ? (
          <div className="grid grid-cols-2 gap-2">
            {rest.map((image, offset) => (
              <PreviewButton
                key={image.src.src}
                image={image}
                projectTitle={projectTitle}
                index={offset + 1}
                onOpen={lightbox.open}
              />
            ))}
          </div>
        ) : null}
        {note ? (
          <p className="label-mono text-ink-muted">{note}</p>
        ) : null}
      </div>
      <ImageLightbox images={images} controls={lightbox} note={note} />
    </>
  );
}

type PreviewButtonProps = {
  image: WorkImage;
  projectTitle: string;
  index: number;
  featured?: boolean;
  onOpen: (index: number) => void;
};

function PreviewButton({
  image,
  projectTitle,
  index,
  featured = false,
  onOpen,
}: PreviewButtonProps): React.ReactElement {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-haspopup="dialog"
      aria-label={`View screen ${index + 1} of ${projectTitle}`}
      className={`group relative block w-full overflow-hidden border border-line bg-cream text-left transition-colors hover:border-accent ${featured ? "aspect-[16/10]" : "aspect-[16/10]"}`}
    >
      <Image
        src={image.src}
        alt=""
        fill
        sizes={featured ? "(min-width: 1024px) 42vw, 100vw" : "(min-width: 1024px) 21vw, 50vw"}
        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
      />
    </button>
  );
}

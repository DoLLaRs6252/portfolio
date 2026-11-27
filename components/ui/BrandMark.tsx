import { BRAND_STAR_PATH } from "@/lib/brandPalette";

type BrandMarkProps = {
  className?: string;
};

export function BrandMark({ className }: BrandMarkProps): React.ReactElement {
  return (
    <svg
      aria-hidden
      // The star spans y 2.5–27.9, so shift the box to centre it and line it up with text.
      viewBox="0 -0.8 32 32"
      className={className}
      fill="currentColor"
    >
      <path d={BRAND_STAR_PATH} />
    </svg>
  );
}

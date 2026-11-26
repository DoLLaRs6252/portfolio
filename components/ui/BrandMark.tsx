import { BRAND_STAR_PATH } from "@/lib/brandPalette";

type BrandMarkProps = {
  className?: string;
};

export function BrandMark({ className }: BrandMarkProps): React.ReactElement {
  return (
    <svg
      aria-hidden
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
    >
      <path d={BRAND_STAR_PATH} />
    </svg>
  );
}

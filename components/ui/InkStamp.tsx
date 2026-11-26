import { BrandMark } from "@/components/ui/BrandMark";

type InkStampProps = {
  label: string;
};

/** A tilted rubber-stamp mark in accent ink; `.ink-stamp` gives it a worn texture. */
export function InkStamp({ label }: InkStampProps): React.ReactElement {
  return (
    <span className="ink-stamp label-mono inline-flex -rotate-6 items-center gap-2 rounded-md border-2 border-accent px-3 py-1.5 text-xs tracking-[0.14em] text-accent">
      <BrandMark className="size-3" />
      {label}
    </span>
  );
}

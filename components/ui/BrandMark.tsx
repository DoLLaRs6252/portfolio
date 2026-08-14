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
      <path d="M16 2.5 18.4 11.2 27.5 9.2 20.8 15.2 27.5 21.2 18.4 19.2 16 27.9 13.6 19.2 4.5 21.2 11.2 15.2 4.5 9.2 13.6 11.2Z" />
    </svg>
  );
}

type BubbleProps = {
  label: string;
};

export function Bubble({ label }: BubbleProps): React.ReactElement {
  return (
    <span
      className="rounded-full px-6 py-3 text-lg transition-transform hover:scale-105"
      style={{
        color: "var(--text-primary)",
        backgroundColor:
          "color-mix(in srgb, var(--secondary) 5%, var(--background))",
        border:
          "1px solid color-mix(in srgb, var(--secondary) 10%, transparent)",
      }}
    >
      {label}
    </span>
  );
}

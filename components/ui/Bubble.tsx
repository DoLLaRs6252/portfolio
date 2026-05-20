type BubbleProps = {
  label: string;
};

export function Bubble({ label }: BubbleProps): React.ReactElement {
  return (
    <span className="rounded-full border border-bubble-border bg-bubble-bg px-6 py-3 text-lg text-text-primary transition-transform hover:scale-105">
      {label}
    </span>
  );
}

type BubbleProps = {
  label: string;
};

export function Bubble({
  label,
}: BubbleProps): React.ReactElement {
  return (
    <span
      className="
        rounded-full
        border
        border-black/10
        bg-black/5
        px-6
        py-3
        text-lg
        text-black
        transition-transform
        hover:scale-105
        dark:border-white/10
        dark:bg-white/5
        dark:text-white
      "
    >
      {label}
    </span>
  );
}
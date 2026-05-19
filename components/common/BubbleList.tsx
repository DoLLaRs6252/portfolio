import { Bubble } from "@/components/ui/Bubble";

type BubbleListProps = {
  items: readonly string[];
  className?: string;
};

export function BubbleList({
  items,
  className = "",
}: BubbleListProps): React.ReactElement {
  return (
    <div
      className={`
        flex
        flex-wrap
        gap-2
        ${className}
      `}
    >
      {items.map((item) => (
        <Bubble
          key={item}
          label={item}
        />
      ))}
    </div>
  );
}
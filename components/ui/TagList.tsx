import { Tag } from "@/components/ui/Tag";

type TagListProps = {
  items: readonly string[];
  className?: string;
};

export function TagList({
  items,
  className = "",
}: TagListProps): React.ReactElement {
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
        <Tag
          key={item}
          label={item}
        />
      ))}
    </div>
  );
}

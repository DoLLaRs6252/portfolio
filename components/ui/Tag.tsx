type TagProps = {
  label: string;
};

export function Tag({ label }: TagProps): React.ReactElement {
  return (
    <span className="rounded-full border border-tag-border bg-tag-bg px-6 py-3 text-lg text-text-primary transition-transform hover:scale-105">
      {label}
    </span>
  );
}

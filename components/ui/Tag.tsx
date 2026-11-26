type TagProps = {
  label: string;
};

/** Inherits text color so it works on both light and dark sections. */
export function Tag({ label }: TagProps): React.ReactElement {
  return (
    <span
      data-tag
      className="rounded-full border border-current/20 bg-current/5 px-3 py-1 text-sm"
    >
      {label}
    </span>
  );
}

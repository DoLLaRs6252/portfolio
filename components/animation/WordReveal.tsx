type WordRevealProps = {
  text: string;
  className?: string;
};

export function WordReveal({
  text,
  className = "",
}: WordRevealProps): React.ReactElement {
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <span className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          data-reveal-word
          className="inline-block will-change-transform"
        >
          {word}
          {index < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}

/**
 * Splits text into words that rise out of a mask one after another when the parent `.reveal`
 * gets `.in` (see Reveal). Screen readers get the full sentence once via aria-label.
 */
export default function SplitWords({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <span aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="word-mask">
          <span className="word" style={{ ['--i' as string]: i }}>
            {w}
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}

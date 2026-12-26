/** Oversized tone-on-tone word behind a heading. Decorative. */
export default function Ghost({ word, rows = 1 }: { word: string; rows?: number }) {
  return (
    <div className="ghost" aria-hidden="true">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i}>{`${word} `.repeat(3)}</div>
      ))}
    </div>
  );
}

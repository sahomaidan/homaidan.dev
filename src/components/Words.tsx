/** Splits a sentence so its words can light up one by one (see Motion.tsx). */
export function Words({ children }: { children: string }) {
  return children.split(" ").map((word, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span className="word">{word}</span>
    </span>
  ));
}

/** Splits a word so its letters can rise one by one. Read out as one word. */
export function Letters({ children }: { children: string }) {
  return (
    <span className="letters">
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {[...children].map((letter, i) => (
          <span key={i} className="letter" style={{ "--i": i } as React.CSSProperties}>
            {letter}
          </span>
        ))}
      </span>
    </span>
  );
}

const SPLITS = [/^(.+?[.?!])\s+(.+)$/, /^(.+),\s+(.+)$/, /^(.+?)\s+—\s+(.+)$/];

/**
 * Renders a plain-string title with its trailing phrase in the editorial
 * serif accent: the second sentence, else the clause after the last comma.
 * Non-string titles pass through untouched.
 */
export default function AccentTitle({ children, brand = false }) {
  if (typeof children !== "string") return children;
  for (const pattern of SPLITS) {
    const match = children.match(pattern);
    if (match) {
      const joiner = pattern === SPLITS[1] ? ", " : " ";
      return (
        <>
          {match[1] + joiner}
          <span className={`title-accent ${brand ? "title-accent-brand" : ""}`}>{match[2]}</span>
        </>
      );
    }
  }
  return children;
}

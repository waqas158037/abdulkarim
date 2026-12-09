import { Fragment, type ReactNode } from "react";

/**
 * Splits a string on *asterisk* markers. Returns segments with a flag
 * so callers can style highlighted words (orange serif italic).
 */
export function parseHighlights(text: string) {
  return text
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((part) =>
      part.startsWith("*") && part.endsWith("*")
        ? { text: part.slice(1, -1), highlight: true }
        : { text: part, highlight: false },
    );
}

export function plainText(text: string) {
  return text.replace(/\*/g, "");
}

export function Highlighted({ text, className }: { text: string; className?: string }): ReactNode {
  return parseHighlights(text).map((seg, i) =>
    seg.highlight ? (
      <em key={i} className={className ?? "font-serif font-normal italic tracking-[-0.02em] text-ember"}>
        {seg.text}
      </em>
    ) : (
      <Fragment key={i}>{seg.text}</Fragment>
    ),
  );
}

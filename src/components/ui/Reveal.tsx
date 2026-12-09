"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { parseHighlights } from "@/lib/highlight";

const ease = [0.16, 1, 0.3, 1] as const;

/** Fades and lifts children into view once. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "p" | "span";
}) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </M>
  );
}

const line: Variants = {
  hidden: { y: "110%" },
  show: ({ i, delay }: { i: number; delay: number }) => ({
    y: 0,
    transition: { duration: 1, delay: delay + i * 0.055, ease },
  }),
};

/**
 * Word-by-word masked reveal. Supports *highlight* markers.
 * The full sentence stays in the DOM as real text for SEO and screen readers.
 */
export function TextReveal({
  text,
  className,
  highlightClass = "font-serif font-normal italic tracking-[-0.02em] text-ember",
  as = "h2",
  delay = 0,
  trigger = "inView",
  id,
}: {
  id?: string;
  text: string;
  className?: string;
  highlightClass?: string;
  as?: "h1" | "h2" | "p";
  delay?: number;
  trigger?: "inView" | "mount";
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  let index = 0;
  const segments = parseHighlights(text);

  const animateProps =
    trigger === "mount"
      ? { animate: "show" as const }
      : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag
      id={id}
      className={className}
      initial={reduce ? false : "hidden"}
      {...animateProps}
    >
      {segments.map((seg, s) =>
        seg.text.split(/(\s+)/).map((w, wi) => {
          if (/^\s+$/.test(w) || w === "") return w;
          const i = index++;
          return (
            <span key={`${s}-${wi}`} className="inline-block overflow-hidden pb-[0.08em] align-top -mb-[0.08em]">
              <motion.span
                className={`inline-block ${seg.highlight ? highlightClass : ""}`}
                variants={line}
                custom={{ i, delay }}
              >
                {w}
              </motion.span>
            </span>
          );
        }),
      )}
    </Tag>
  );
}

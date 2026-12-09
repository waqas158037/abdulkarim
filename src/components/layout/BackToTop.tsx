"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";

/** Floating orange back-to-top button, shown once the hero is out of view. */
export function BackToTop() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 700));
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#top"
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full bg-ember text-black shadow-[0_10px_30px_-8px_rgb(255_91_20/0.7)] transition-colors hover:bg-ember-soft sm:bottom-8 sm:right-8"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          <ArrowUp aria-hidden className="size-5" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

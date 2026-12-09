"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { site } from "@/content/site";

/**
 * Short intro curtain. Shown once per session, skipped for reduced motion.
 * It never blocks content for more than ~1.4s and is purely decorative.
 */
export function Loader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    const seen = reduce || sessionStorage.getItem("ak-intro");
    sessionStorage.setItem("ak-intro", "1");
    const t = setTimeout(() => setShow(false), seen ? 0 : 1350);
    return () => clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden
          className="intro-curtain fixed inset-0 z-[100] flex items-end bg-ink"
          initial={{ clipPath: "inset(0 0 0 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="container-x flex w-full items-end justify-between pb-10">
            <div className="overflow-hidden">
              <motion.p
                className="text-display text-[clamp(2.5rem,9vw,8rem)]"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                {site.name}
                <span className="text-ember">.</span>
              </motion.p>
            </div>
            <motion.span
              className="eyebrow mb-4 hidden text-mist sm:block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {site.role}
            </motion.span>
          </div>
          <motion.div
            className="absolute inset-x-0 bottom-0 h-px origin-left bg-ember"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Loads the WebGL scene only on capable devices, after first paint,
 * and pauses rendering whenever the hero is off-screen.
 * The CSS backdrop underneath is the fallback.
 */
export function HeroCanvas() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!hasWebGL()) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData) return;
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 200));
    const id = idle(() => setEnabled(true));
    return () => {
      if (window.cancelIdleCallback && typeof id === "number") window.cancelIdleCallback(id);
    };
  }, []);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const t = setTimeout(() => setReady(true), 120);
    return () => clearTimeout(t);
  }, [enabled]);

  return (
    <div
      ref={ref}
      className="absolute inset-0 transition-opacity duration-[1600ms] ease-out-expo"
      style={{ opacity: ready ? 1 : 0 }}
    >
      {enabled && <HeroScene active={visible} reduced={reduce} />}
    </div>
  );
}

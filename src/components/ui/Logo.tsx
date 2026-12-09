"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { site } from "@/content/site";

/**
 * The supplied logo, presented with a layered 3D treatment:
 *  - a slow idle sway (CSS, paused for reduced motion)
 *  - pointer-driven tilt
 *  - stacked depth layers for thickness and a moving metallic sheen
 *    masked to the logo's own shape, so the artwork itself is untouched.
 *
 * If no logo file is configured, a plain wordmark is shown in its slot.
 */
export function Logo({ height = 22, tone = "dark" }: { height?: number; tone?: "dark" | "light" }) {
  const { src, width, height: natH, alt } = site.assets.logo;
  const h = height;
  const height_ = natH;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [14, -14]), { stiffness: 180, damping: 16 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 180, damping: 16 });

  if (!src) {
    return (
      <span
        className={`flex items-center gap-2 text-[0.95rem] font-semibold tracking-[-0.02em] ${
          tone === "dark" ? "text-ink" : "text-bone"
        }`}
        data-asset-slot="logo"
        title="Logo slot: add your file to /public/brand and set site.assets.logo.src"
      >
        <span className="relative grid size-2.5 place-items-center">
          <span className="absolute size-2.5 rounded-full bg-ember" />
          <span className="absolute size-2.5 animate-ping rounded-full bg-ember/60" />
        </span>
        {site.name}
      </span>
    );
  }

  const w = Math.round((h * width) / height_);
  const mask = {
    WebkitMaskImage: `url(${src})`,
    maskImage: `url(${src})`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
  } as const;

  const stage = (
    <span
      ref={ref}
      className="logo-stage relative inline-block"
      style={{ width: w, height: h }}
      onPointerMove={(e) => {
        if (reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.span className="absolute inset-0 block" style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}>
        <span className="logo-body absolute inset-0 block">
          {/* soft ember glow behind */}
          <span
            aria-hidden
            className="absolute inset-0 bg-ember opacity-50 blur-md"
            style={{ ...mask, transform: "translateZ(-12px) scale(1.05)" }}
          />
          {/* depth layers for thickness */}
          {[-6, -4, -2].map((z) => (
            <span
              key={z}
              aria-hidden
              className="absolute inset-0 bg-[#3a1a0a]"
              style={{ ...mask, transform: `translateZ(${z}px)` }}
            />
          ))}
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height_}
            sizes={`${w * 2}px`}
            preload
            className="relative block h-full w-full object-contain"
            style={{ transform: "translateZ(0.5px)" }}
          />
          {/* metallic sheen, clipped to the logo's silhouette */}
          <span aria-hidden className="logo-sheen absolute inset-0" style={{ ...mask, transform: "translateZ(1px)" }} />
        </span>
      </motion.span>
    </span>
  );

  // The wordmark is white, so on the white navbar it sits in a dark capsule.
  return tone === "dark" ? (
    <span className="relative inline-flex items-center overflow-hidden rounded-full bg-ink px-4 py-2.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_6px_18px_-8px_rgb(0_0_0/0.6)]">
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_120%_at_85%_0%,rgb(255_91_20/0.28),transparent_70%)]" />
      {stage}
    </span>
  ) : (
    stage
  );
}

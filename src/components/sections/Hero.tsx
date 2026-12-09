"use client";

import Image from "next/image";
import { useRef } from "react";
import { Mail } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { site } from "@/content/site";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { GhostButton, TalkButton } from "@/components/ui/Buttons";
import { LinkedinIcon, WhatsappIcon } from "@/components/ui/BrandIcons";
import { TextReveal } from "@/components/ui/Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

/** Unframed photo: edges fade into the page so the black studio backdrop disappears. */
const photoMask = {
  WebkitMaskImage: "radial-gradient(ellipse 50% 52% at 50% 46%, #000 70%, transparent 100%)",
  maskImage: "radial-gradient(ellipse 50% 52% at 50% 46%, #000 70%, transparent 100%)",
} as const;

function Portrait() {
  const { src, width, height, alt } = site.assets.portrait;
  if (!src) {
    return (
      <div data-asset-slot="portrait" className="absolute inset-[15%] grid place-items-center rounded-full border border-dashed border-white/20 text-center">
        <span className="eyebrow text-ember">Portrait slot</span>
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      preload
      fetchPriority="high"
      loading="eager"
      sizes="(min-width: 1024px) 46vw, 100vw"
      className="absolute inset-0 h-full w-full object-cover"
      style={photoMask}
    />
  );
}

const socials = [
  { href: site.contact.linkedin, label: "LinkedIn", icon: <LinkedinIcon className="size-3.5" />, external: true },
  { href: site.contact.whatsapp, label: "WhatsApp", icon: <WhatsappIcon className="size-3.5" />, external: true },
  { href: `mailto:${site.contact.email}`, label: "Email", icon: <Mail aria-hidden className="size-3.5" />, external: false },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-15%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0.1]);
  const { hero } = site;

  return (
    <section
      id="home"
      ref={ref}
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28 lg:pt-24"
    >
      {/* Background: deep charcoal with a warm glow behind the photo and faint contour lines */}
      <div aria-hidden className="absolute inset-0 -z-30 bg-[radial-gradient(70%_80%_at_75%_45%,#1a0f0a_0%,#0b0b0c_55%,#070707_100%)]" />
      <div aria-hidden className="absolute inset-0 -z-30 bg-[radial-gradient(38%_45%_at_72%_48%,rgb(255_91_20/0.22),transparent_70%)]" />
      <svg aria-hidden className="absolute inset-0 -z-20 h-full w-full opacity-[0.07]" preserveAspectRatio="none" viewBox="0 0 1440 900">
        {Array.from({ length: 9 }).map((_, i) => (
          <path
            key={i}
            d={`M ${700 + i * 10} ${-20} C ${1500 - i * 40} ${180 + i * 30}, ${700 + i * 50} ${520 - i * 10}, ${1480} ${760 + i * 24}`}
            fill="none"
            stroke="#fff"
            strokeWidth="1"
          />
        ))}
      </svg>

      <div className="container-x relative grid flex-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
        {/* Left: copy */}
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-10 lg:col-span-6 xl:col-span-6">
          <motion.p
            className="mb-6 font-medium tracking-[0.02em] text-ember"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
          >
            {hero.eyebrow}
          </motion.p>

          <TextReveal
            as="h1"
            trigger="mount"
            delay={0.4}
            text={hero.headline}
            className="max-w-[16ch] text-[clamp(2.6rem,5vw,5rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-balance"
            highlightClass="font-serif font-normal italic tracking-[-0.02em] text-ember pr-[0.05em]"
          />

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.95, ease }}
          >
            <p className="mt-7 max-w-lg text-[1.05rem] leading-relaxed text-bone/75">{hero.intro}</p>
            <p className="mt-3 max-w-lg text-[1.05rem] font-medium text-bone">{hero.support}</p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <TalkButton label={hero.secondaryCta.label} />
              <GhostButton href={hero.primaryCta.href}>{hero.primaryCta.label}</GhostButton>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: unframed photo with floating 3D shapes */}
        <div className="relative lg:col-span-6 xl:col-span-5 xl:col-start-8">
          <motion.div
            className="relative mx-auto aspect-square w-full max-w-[34rem]"
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, delay: 0.3, ease }}
          >
            <motion.div className="absolute inset-0" style={{ y: photoY }}>
              <Portrait />
            </motion.div>
            {/* 3D shapes overlay, larger than the photo so shapes can sit on its edges */}
            <div aria-hidden className="pointer-events-none absolute -inset-[12%] z-10">
              <HeroCanvas />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom row: scroll cue */}
      <div className="container-x relative z-10 flex items-center justify-between pb-8 pt-6">
        <a href="#about" className="group flex items-center gap-4 text-sm text-mist transition-colors hover:text-bone" aria-label="Scroll down to About section">
          <span aria-hidden className="grid size-11 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-ember">
            <span className="relative flex h-5 w-3 justify-center overflow-hidden rounded-full border border-white/50">
              <span className="scroll-dot mt-1 block h-1.5 w-0.5 rounded-full bg-ember" />
            </span>
          </span>
          Scroll down
        </a>
      </div>

      {/* Right edge: follow links */}
      <div className="absolute right-[clamp(0.75rem,2.2vw,2.25rem)] top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-5 xl:flex">
        <span className="eyebrow text-[0.62rem] text-mist [writing-mode:vertical-rl]">Follow me on</span>
        <span aria-hidden className="h-10 w-px bg-white/25" />
        <ul className="flex flex-col gap-3">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-label={`${s.label}${s.external ? " (opens in a new tab)" : ""}`}
                className="grid size-8 place-items-center rounded-full bg-white/[0.08] text-bone/80 transition-colors hover:bg-ember hover:text-black"
              >
                {s.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

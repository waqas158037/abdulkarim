"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { skillCategories } from "@/content/skills";
import { SectionLabel } from "@/components/ui/Buttons";
import { TextReveal } from "@/components/ui/Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

export function Skills() {
  const [current, setCurrent] = useState(0);
  const [hovered, setHovered] = useState<string | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();
  const cat = skillCategories[current];

  const onKey = (e: KeyboardEvent) => {
    const n = skillCategories.length;
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (current + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (current - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next !== null) {
      e.preventDefault();
      setCurrent(next);
      tabs.current[next]?.focus();
    }
  };

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative overflow-hidden py-28 sm:py-36 lg:py-44">
      <div aria-hidden className="pointer-events-none absolute right-[-20%] top-1/3 size-[50rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_91_20/0.09),transparent)]" />

      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-12">
          <SectionLabel index="03">Skills</SectionLabel>
          <TextReveal
            id="skills-title"
            text="A toolkit built around *.NET* and the web."
            className="text-display mt-8 max-w-4xl text-[clamp(2.4rem,5vw,4.8rem)] text-balance"
          />
        </div>

        {/* Category switcher */}
        <div className="lg:col-span-5">
          <div
            role="tablist"
            aria-label="Skill categories"
            aria-orientation="vertical"
            onKeyDown={onKey}
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-line lg:px-0"
          >
            {skillCategories.map((c, i) => {
              const selected = i === current;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls="skills-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setCurrent(i)}
                  onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setCurrent(i)}
                  className={`group relative flex shrink-0 items-center justify-between gap-6 rounded-full border px-5 py-2.5 text-left transition-colors duration-500 lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:px-0 lg:py-6 ${
                    selected ? "border-ember bg-ember text-black lg:bg-transparent lg:text-bone" : "border-white/15 text-mist hover:text-bone"
                  }`}
                >
                  <span className="flex items-baseline gap-5">
                    <span className={`hidden font-mono text-xs lg:inline ${selected ? "text-ember" : ""}`}>0{i + 1}</span>
                    <span className="whitespace-nowrap text-sm font-medium lg:text-[clamp(1.6rem,2.4vw,2.2rem)] lg:font-semibold lg:tracking-[-0.035em]">
                      {c.label}
                    </span>
                  </span>
                  <span className="hidden font-mono text-xs lg:inline">{String(c.skills.length).padStart(2, "0")}</span>
                  {selected && (
                    <motion.span
                      layoutId="skill-underline"
                      className="absolute bottom-[-1px] left-0 hidden h-px w-full bg-ember lg:block"
                      transition={{ duration: 0.6, ease }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={cat.id}
              className="mt-8 max-w-sm text-mist"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
            >
              {cat.summary}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Orbital composition (desktop) / tag cloud (mobile) */}
        <div id="skills-panel" role="tabpanel" aria-labelledby={`tab-${cat.id}`} className="lg:col-span-7">
          <h3 className="sr-only">{cat.label} skills</h3>

          {/* Mobile & tablet list */}
          <ul className="flex flex-wrap gap-2.5 lg:hidden">
            {cat.skills.map((s, i) => (
              <motion.li
                key={`${cat.id}-${s}`}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.04, ease }}
                className="rounded-full border border-white/12 bg-graphite px-4 py-2.5 text-[0.95rem]"
              >
                {s}
              </motion.li>
            ))}
          </ul>

          <div aria-hidden className="relative mx-auto hidden aspect-square w-full max-w-[38rem] lg:block">
            {/* rings */}
            <div className="absolute inset-[4%] rounded-full border border-white/[0.07]" />
            <div className="orbit-spin absolute inset-[4%] rounded-full border border-dashed border-white/[0.09]" />
            <div className="absolute inset-[22%] rounded-full border border-white/[0.07]" />
            <div className="orbit-spin-rev absolute inset-[22%] rounded-full">
              <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember shadow-[0_0_16px_4px_rgb(255_91_20/0.6)]" />
            </div>
            {/* core */}
            <div className="absolute inset-[37%] grid place-items-center rounded-full border border-white/10 bg-[radial-gradient(circle_at_35%_30%,#2a2a2d,#0b0b0c_70%)] shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_30px_80px_-20px_rgb(255_91_20/0.35)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={cat.id}
                  className="px-4 text-center"
                  initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.45, ease }}
                >
                  <p className="eyebrow text-[0.6rem] text-ember">0{current + 1}</p>
                  <p className="mt-1 text-xl font-semibold tracking-[-0.03em]">{hovered ?? cat.label}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            {/* skills around the orbits */}
            <AnimatePresence>
              {cat.skills.map((s, i) => {
                const n = cat.skills.length;
                const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
                const radius = i % 2 === 0 ? 46 : 31;
                const x = 50 + Math.cos(angle) * radius;
                const y = 50 + Math.sin(angle) * radius;
                return (
                  <motion.span
                    key={`${cat.id}-${s}`}
                    className="absolute z-10 cursor-default whitespace-nowrap rounded-full border border-white/12 bg-ink/90 px-4 py-2 text-sm text-bone/90 shadow-[0_8px_30px_-10px_rgb(0_0_0/0.8)] transition-colors duration-300 hover:border-ember hover:bg-ember hover:text-black"
                    style={{ left: `${x}%`, top: `${y}%`, translateX: "-50%", translateY: "-50%" }}
                    initial={reduce ? false : { opacity: 0, scale: 0.6, left: "50%", top: "50%" }}
                    animate={{ opacity: 1, scale: 1, left: `${x}%`, top: `${y}%` }}
                    exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.25 } }}
                    transition={{ duration: 0.8, delay: i * 0.035, ease }}
                    onMouseEnter={() => setHovered(s)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    {s}
                  </motion.span>
                );
              })}
            </AnimatePresence>
          </div>
          {/* Screen-reader & desktop-accessible list for the orbit */}
          <ul className="sr-only hidden lg:block">
            {cat.skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

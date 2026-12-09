"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { Project } from "@/content/projects";

/** Abstract placeholder art, so empty slots look intentional rather than broken. */
function PlaceholderArt({ index }: { index: number }) {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_80%_0%,#232325,#0b0b0c_70%)]">
      <div className="grid-lines absolute inset-0 opacity-60" />
      <div
        className="absolute left-1/2 top-1/2 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110"
        style={{ rotate: `${index * 37}deg` }}
      >
        <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember" />
      </div>
      <div className="absolute left-1/2 top-1/2 aspect-square w-[24%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15" />
      <span className="eyebrow absolute bottom-4 left-5 text-[0.62rem] text-mist">Screenshot coming soon</span>
    </div>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });

  const number = String(index + 1).padStart(2, "0");
  const hasLinks = Boolean(project.liveUrl || project.repoUrl);

  return (
    <motion.article
      ref={ref}
      data-placeholder={project.placeholder ? "true" : undefined}
      className="group relative flex flex-col"
      style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 5);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 5);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] border border-white/10 bg-graphite">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? `${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 45vw, 92vw"
            className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
          />
        ) : (
          <PlaceholderArt index={index} />
        )}
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        {project.liveUrl && (
          <span aria-hidden className="absolute right-4 top-4 grid size-12 translate-y-2 scale-75 place-items-center rounded-full bg-ember text-black opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100">
            <ArrowUpRight className="size-5" />
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-6">
        <div className="flex items-baseline justify-between gap-6">
          <div>
          {project.kicker && <p className="eyebrow mb-2 text-[0.62rem] text-ember">{project.kicker}</p>}
          <h3 className="text-2xl font-semibold tracking-[-0.035em] sm:text-[1.75rem]">
            <span className="mr-3 font-mono text-xs font-normal tracking-normal text-ember">{number}</span>
            {project.title}
          </h3>
          </div>
          {project.year && <span className="font-mono text-xs text-mist">{project.year}</span>}
        </div>
        <p className="mt-3 max-w-xl leading-relaxed text-mist">{project.description}</p>
        {project.tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
            {project.tags.map((t) => (
              <li key={t} className="rounded-full border border-white/12 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-bone/70">
                {t}
              </li>
            ))}
          </ul>
        )}
        {hasLinks && (
          <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="group/l inline-flex items-center gap-1.5 text-bone hover:text-ember">
                Live demo
                <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5" />
                <span className="sr-only">for {project.title} (opens in a new tab)</span>
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-mist hover:text-bone">
                <GithubIcon className="size-4" />
                Source code
                <span className="sr-only">for {project.title} (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import { experience, type Experience as Job } from "@/content/experience";
import { SectionLabel } from "@/components/ui/Buttons";
import { TextReveal } from "@/components/ui/Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

function Entry({ job, index, onActive }: { job: Job; index: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const centred = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (centred) onActive(index);
  }, [centred, index, onActive]);

  return (
    <li ref={ref} className="relative pb-20 pl-10 last:pb-0 sm:pl-16">
      {/* node on the rail */}
      <span aria-hidden className="absolute left-0 top-3 -translate-x-1/2">
        <span className={`block size-3 rounded-full border transition-colors duration-500 ${centred ? "border-ember bg-ember" : "border-white/30 bg-ink"}`} />
        <span className={`absolute inset-0 rounded-full bg-ember/50 transition-transform duration-700 ${centred ? "scale-[2.6] opacity-0" : "scale-0"}`} />
      </span>

      <motion.article
        initial={reduce ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 1, ease }}
        className={`transition-opacity duration-700 ${centred ? "opacity-100" : "lg:opacity-55"}`}
      >
        <p className="eyebrow text-mist">
          <time>{job.start}</time> <span className="text-ember">—</span> <time>{job.end}</time>
        </p>
        <h3 className="mt-4 text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-none tracking-[-0.045em]">{job.company}</h3>
        <p className="mt-3 font-serif text-2xl italic text-ember">{job.position}</p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-bone/80">{job.description}</p>

        {job.highlights.length > 0 && (
          <ul className="mt-9 grid max-w-3xl gap-x-8 border-t border-line sm:grid-cols-2" aria-label={`Key work at ${job.company}`}>
            {job.highlights.map((h, i) => (
              <li key={h} className="group flex items-baseline gap-4 border-b border-line py-4 text-[0.98rem] text-bone/85">
                <span className="font-mono text-[0.68rem] text-mist transition-colors group-hover:text-ember">{String(i + 1).padStart(2, "0")}</span>
                <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1">{h}</span>
              </li>
            ))}
          </ul>
        )}
      </motion.article>
    </li>
  );
}

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative border-t border-line bg-coal py-28 sm:py-36 lg:py-44">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionLabel index="02">Experience</SectionLabel>
            <TextReveal
              id="experience-title"
              text="Where the *work* happened."
              className="text-display mt-8 text-[clamp(2.4rem,4.6vw,4.4rem)] text-balance"
            />
            {/* desktop index of companies, follows scroll */}
            <ol className="mt-12 hidden space-y-1 lg:block" aria-hidden>
              {experience.map((job, i) => (
                <li key={job.company} className="flex items-center gap-4 py-1.5">
                  <span className={`h-px transition-all duration-700 ease-out-expo ${active === i ? "w-12 bg-ember" : "w-5 bg-white/20"}`} />
                  <span className={`text-sm transition-colors duration-500 ${active === i ? "text-bone" : "text-mist"}`}>{job.company}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="relative lg:col-span-8">
          {/* rail */}
          <span aria-hidden className="absolute bottom-0 left-0 top-3 w-px bg-white/10" />
          <motion.span aria-hidden style={{ scaleY: progress }} className="absolute bottom-0 left-0 top-3 w-px origin-top bg-gradient-to-b from-ember to-ember/30" />
          <ol ref={listRef}>
            {experience.map((job, i) => (
              <Entry key={job.company} job={job} index={i} onActive={setActive} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

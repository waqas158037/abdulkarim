import { skillCategories } from "@/content/skills";

/** Slow, decorative band of every technology. Hidden from assistive tech (the Skills section lists them). */
export function Marquee() {
  const all = skillCategories.flatMap((c) => c.skills);
  const row = [...all, ...all];
  return (
    <div aria-hidden className="relative overflow-hidden border-y border-line bg-coal py-6 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((s, i) => (
          <span key={i} className="flex items-center gap-10 text-[clamp(1.5rem,3vw,2.4rem)] font-medium tracking-[-0.03em] text-white/25">
            {s}
            <span className="size-1.5 rounded-full bg-ember/70" />
          </span>
        ))}
      </div>
    </div>
  );
}

import { site } from "@/content/site";
import { Reveal, TextReveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/Buttons";

export function About() {
  const { about } = site;
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-28 sm:py-36 lg:py-44">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-14">
        <div className="lg:col-span-12">
          <SectionLabel index="01">About</SectionLabel>
        </div>

        <div className="lg:col-span-7">
          <TextReveal
            id="about-title"
            text={about.heading}
            className="text-display text-[clamp(2.4rem,5.6vw,5.4rem)] text-balance"
          />
        </div>

        <div className="space-y-6 lg:col-span-5 lg:pt-4">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className={i === 0 ? "text-xl leading-relaxed text-bone sm:text-[1.4rem] sm:leading-[1.5]" : "leading-relaxed text-mist sm:text-lg"}>
                {p}
              </p>
            </Reveal>
          ))}
        </div>

        <ul className="mt-6 grid border-t border-line sm:grid-cols-2 lg:col-span-12 lg:mt-10 lg:grid-cols-4">
          {about.facts.map((fact, i) => (
            <Reveal
              as="li"
              key={fact}
              delay={i * 0.07}
              className="group relative border-b border-line py-7 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0"
            >
              <span className="eyebrow block text-[0.65rem] text-ember">{String(i + 1).padStart(2, "0")}</span>
              <span className="mt-3 block text-lg font-medium tracking-[-0.02em] transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">
                {fact}
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

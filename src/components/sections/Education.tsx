import { certifications, education, type Credential } from "@/content/education";
import { SectionLabel } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";

function List({ title, items }: { title: string; items: Credential[] }) {
  return (
    <div>
      <h3 className="eyebrow text-mist">{title}</h3>
      <ul className="mt-6 border-t border-line">
        {items.map((item, i) => (
          <Reveal as="li" key={item.title} delay={i * 0.06} className="group flex flex-col gap-1 border-b border-line py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
            <span className="text-xl font-semibold tracking-[-0.03em] transition-colors duration-300 group-hover:text-ember sm:text-2xl">
              {item.title}
            </span>
            <span className="text-mist sm:text-right">{item.institution}</span>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

export function Education() {
  return (
    <section aria-labelledby="education-title" className="relative py-28 sm:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-4">
          <SectionLabel index="05">Education</SectionLabel>
          <h2 id="education-title" className="text-display mt-8 text-[clamp(2.2rem,4vw,3.6rem)]">
            Education <span className="font-serif font-normal italic text-ember">&amp;</span> Certifications
          </h2>
        </div>
        <div className="grid gap-14 lg:col-span-8">
          <List title="Education" items={education} />
          <List title="Certificates" items={certifications} />
        </div>
      </div>
    </section>
  );
}

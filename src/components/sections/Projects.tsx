import { projects } from "@/content/projects";
import { SectionLabel } from "@/components/ui/Buttons";
import { Reveal, TextReveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function Projects() {
  const pending = projects.every((p) => p.placeholder);
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative border-t border-line bg-coal py-28 sm:py-36 lg:py-44">
      <div className="container-x">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-8">
            <SectionLabel index="04">Featured Projects</SectionLabel>
            <TextReveal
              id="projects-title"
              text="Selected *work.*"
              className="text-display mt-8 text-[clamp(2.8rem,7vw,6.5rem)]"
            />
          </div>
          <Reveal className="lg:col-span-4">
            <p className="max-w-sm leading-relaxed text-mist">
              {pending
                ? "Case studies are being prepared. Detailed project write-ups, screenshots and links will appear here shortly."
                : "Business applications built for manufacturing teams, from costing and quotations to the shop floor."}
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:mt-24 lg:gap-x-12 lg:gap-y-24">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 2) * 0.1} className={i % 2 === 1 ? "md:mt-24" : ""}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

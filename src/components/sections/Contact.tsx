import { ArrowUpRight, Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { SectionLabel, TalkButton } from "@/components/ui/Buttons";
import { LinkedinIcon, WhatsappIcon } from "@/components/ui/BrandIcons";
import { Reveal, TextReveal } from "@/components/ui/Reveal";

function Row({ href, label, value, icon, external }: { href: string; label: string; value: string; icon: ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group relative flex items-center justify-between gap-6 overflow-hidden border-b border-line py-6 sm:py-7"
    >
      <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-white/[0.03] transition-transform duration-500 ease-out-expo group-hover:scale-y-100" />
      <span className="relative flex min-w-0 items-center gap-5">
        <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/12 text-mist transition-colors duration-500 group-hover:border-ember group-hover:bg-ember group-hover:text-black">
          {icon}
        </span>
        <span className="min-w-0">
          <span className="eyebrow block text-[0.62rem] text-mist">{label}</span>
          <span className="mt-1 block truncate text-lg font-medium tracking-[-0.02em] sm:text-2xl">{value}</span>
        </span>
      </span>
      <ArrowUpRight aria-hidden className="relative size-6 shrink-0 text-mist transition-all duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ember" />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}

export function Contact() {
  const { contact, contactSection } = site;
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line py-28 sm:py-36 lg:py-44">
      <div aria-hidden className="pointer-events-none absolute -bottom-[30rem] left-1/2 size-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_91_20/0.16),transparent)]" />
      <div className="container-x relative">
        <SectionLabel index="06">Contact</SectionLabel>
        <TextReveal
          id="contact-title"
          text={contactSection.heading}
          className="text-display mt-8 max-w-[16ch] text-[clamp(2.6rem,7vw,7rem)] text-balance"
        />

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-x-6">
          <Reveal className="flex flex-col gap-10 lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-bone/80">{contactSection.text}</p>
            <div>
              <TalkButton size="lg" label="Let's Talk on WhatsApp" />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="border-t border-line lg:col-span-7">
            <Row href={`mailto:${contact.email}`} label="Email" value={contact.email} icon={<Mail className="size-[1.1rem]" aria-hidden />} />
            <Row href={contact.whatsapp} external label="WhatsApp" value={contact.phoneDisplay} icon={<WhatsappIcon className="size-[1.1rem]" />} />
            <Row href={`tel:${contact.phoneE164}`} label="Phone" value={contact.phoneDisplay} icon={<Phone className="size-[1.1rem]" aria-hidden />} />
            <Row href={contact.linkedin} external label="LinkedIn" value="in/abdul-karim" icon={<LinkedinIcon className="size-[1.05rem]" />} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

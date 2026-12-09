import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { LinkedinIcon, WhatsappIcon } from "@/components/ui/BrandIcons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-line bg-coal">
      <div className="container-x py-14 sm:py-16">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="space-y-4">
            <Logo height={30} tone="light" />
            <p className="max-w-xs text-sm leading-relaxed text-mist">
              {site.role}. Building secure, scalable software across the .NET ecosystem.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-3 text-sm sm:grid-cols-3">
            {site.nav.map((n) => (
              <a key={n.href} href={n.href} className="text-mist transition-colors hover:text-bone">
                {n.label}
              </a>
            ))}
          </nav>

          <a
            href="#top"
            className="group flex items-center gap-4 self-start text-sm text-mist transition-colors hover:text-bone"
            aria-label="Back to top"
          >
            Back to top
            <span className="grid size-12 place-items-center overflow-hidden rounded-full border border-white/15 transition-colors duration-500 group-hover:border-ember group-hover:bg-ember group-hover:text-black">
              <span className="relative block size-4">
                <ArrowUp aria-hidden className="absolute size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-8" />
                <ArrowUp aria-hidden className="absolute size-4 translate-y-8 transition-transform duration-500 ease-out-expo group-hover:translate-y-0" />
              </span>
            </span>
          </a>
        </div>

        <div className="mt-14 flex flex-col-reverse gap-6 border-t border-line pt-8 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href={`mailto:${site.contact.email}`} className="hover:text-bone">
              {site.contact.email}
            </a>
            <a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className="hover:text-bone">
              <LinkedinIcon className="size-4" />
            </a>
            <a href={site.contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp (opens in a new tab)" className="hover:text-bone">
              <WhatsappIcon className="size-4" />
            </a>
          </div>
        </div>
      </div>
      {/* oversized signature */}
      <div aria-hidden className="overflow-hidden">
        <p className="text-display translate-y-[18%] select-none whitespace-nowrap text-center text-[16.5vw] leading-none text-white/[0.035]">
          {site.name}
        </p>
      </div>
    </footer>
  );
}

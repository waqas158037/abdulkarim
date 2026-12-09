import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { Magnetic } from "./Magnetic";

/**
 * Orange "Let's Talk" pill that opens WhatsApp in a new tab.
 * The arrow slides out and a fresh one slides in on hover.
 */
export function TalkButton({
  label = "Let's Talk",
  size = "md",
  className = "",
}: {
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "h-10 pl-4 pr-1.5 text-[0.78rem] gap-2.5",
    md: "h-13 pl-6 pr-2 text-sm gap-3",
    lg: "h-16 pl-8 pr-2.5 text-base gap-4",
  } as const;
  const dot = { sm: "size-7", md: "size-9", lg: "size-11" } as const;

  return (
    <Magnetic>
      <a
        href={site.contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label}: chat with ${site.name} on WhatsApp (opens in a new tab)`}
        className={`group relative inline-flex items-center overflow-hidden rounded-full bg-ember font-semibold uppercase tracking-[0.08em] text-black transition-[background-color,box-shadow] duration-500 ease-out-expo hover:bg-ember-soft hover:shadow-[0_10px_40px_-10px_rgb(255_91_20/0.8)] ${sizes[size]} ${className}`}
      >
        <span className="relative overflow-hidden">
          <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">{label}</span>
          <span aria-hidden className="absolute inset-0 translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-y-0">
            {label}
          </span>
        </span>
        <span className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-black text-ember ${dot[size]}`}>
          <ArrowUpRight aria-hidden className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-5 group-hover:-translate-y-5" />
          <ArrowUpRight aria-hidden className="absolute size-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      </a>
    </Magnetic>
  );
}

export function GhostButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Magnetic>
      <a
        href={href}
        className="group inline-flex h-13 items-center gap-3 rounded-full border border-white/15 pl-6 pr-5 text-sm font-medium text-bone transition-colors duration-500 ease-out-expo hover:border-bone hover:bg-bone hover:text-ink"
      >
        {children}
        <ArrowDownRight aria-hidden className="size-4 transition-transform duration-500 ease-out-expo group-hover:rotate-[-45deg]" />
      </a>
    </Magnetic>
  );
}

export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="eyebrow flex items-center gap-3 text-mist">
      <span className="text-ember">{index}</span>
      <span aria-hidden className="h-px w-10 bg-white/20" />
      {children}
    </p>
  );
}

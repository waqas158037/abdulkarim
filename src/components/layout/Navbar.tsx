"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { TalkButton } from "@/components/ui/Buttons";

const ease = [0.16, 1, 0.3, 1] as const;

export function Navbar() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState("#home");
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  // Hide on fast scroll down, reveal on scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(!open && y > 400 && y > prev + 4);
    if (y < prev - 4) setHidden(false);
  });

  // Scroll-spy for the active link.
  useEffect(() => {
    const ids = site.nav.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Lock scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-5 sm:pt-5"
        initial={reduce ? false : { y: -90, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.8, ease, delay: hidden ? 0 : 0.1 }}
      >
        <nav
          aria-label="Primary"
          className={`flex h-15 w-full max-w-6xl items-center justify-between gap-4 rounded-full border border-white/20 pl-5 pr-2 text-bone transition-[background-color,backdrop-filter,border-color] duration-500 ${
            scrolled ? "border-white/15 bg-ink/35 backdrop-blur-md" : "bg-transparent"
          }`}
        >
          <a href="#home" className="flex shrink-0 items-center rounded-full" aria-label={`${site.name}, back to top`}>
            <Logo height={20} tone="light" />
          </a>

          <ul className="ml-auto hidden items-center gap-1 lg:flex">
            {site.nav.map((item) => {
              const isActive = active === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className="group relative block rounded-full px-4 py-2 text-[0.86rem] font-medium tracking-[-0.01em] text-bone/70 transition-colors duration-300 hover:text-bone"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-white/10"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                    <span
                      aria-hidden
                      className="absolute bottom-1 left-1/2 h-[3px] w-[3px] -translate-x-1/2 scale-0 rounded-full bg-ember transition-transform duration-300 group-hover:scale-100"
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <TalkButton size="sm" />
            <button
              type="button"
              className="relative grid size-11 place-items-center rounded-full border border-white/20 text-bone lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span aria-hidden className="relative block h-3 w-4.5">
                <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-all duration-500 ease-out-expo ${open ? "top-1/2 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-all duration-500 ease-out-expo ${open ? "top-1/2 -rotate-45" : "top-full"}`} />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink/98 px-6 pb-10 pt-28 backdrop-blur-sm lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 3rem) 2.6rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3rem) 2.6rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3rem) 2.6rem)" }}
            transition={{ duration: reduce ? 0 : 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="flex flex-1 flex-col justify-center gap-1">
              {site.nav.map((item, i) => (
                <li key={item.href} className="overflow-hidden border-b border-line">
                  <motion.a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4 text-[clamp(2.2rem,10vw,3.5rem)] font-semibold tracking-[-0.04em]"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15 + i * 0.05, ease }}
                  >
                    <span className={active === item.href ? "text-ember" : ""}>{item.label}</span>
                    <span className="font-mono text-xs text-mist">0{i + 1}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-4">
              <a href={`mailto:${site.contact.email}`} className="text-sm text-mist underline-offset-4 hover:underline">
                {site.contact.email}
              </a>
              <TalkButton size="lg" className="w-full justify-between" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

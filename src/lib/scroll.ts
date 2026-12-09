"use client";

import type Lenis from "lenis";

let lenisRef: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  lenisRef = l;
}

/** Smoothly scrolls to an in-page anchor (#id), falling back to native scrolling. */
export function scrollToHash(hash: string) {
  const target = hash === "#home" || hash === "#top" ? 0 : document.querySelector<HTMLElement>(hash);
  if (target === null) return;
  if (lenisRef) {
    lenisRef.scrollTo(target, { offset: 0, duration: 1.4 });
  } else if (target === 0) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  history.replaceState(null, "", hash === "#top" ? "#home" : hash);
  // Move keyboard focus to the section for accessibility.
  if (target !== 0) {
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
}

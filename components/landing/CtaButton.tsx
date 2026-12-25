"use client";

import type { ReactNode } from "react";

/** Smooth-scrolls to a form, then focuses its first field.
 *  Hero CTA → hero form; every other CTA → the CTA block form. On phones the hero form
 *  is hidden, so the hero CTA falls back to the CTA block form. */
export function scrollToForm(target: "hero" | "cta") {
  const hero = document.getElementById("hero-form-card");
  const useHero = target === "hero" && hero !== null && hero.offsetParent !== null;
  const id = useHero ? "hero-form" : "cta-form";
  const card = document.getElementById(`${id}-card`);
  if (!card) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  window.setTimeout(() => document.getElementById(`${id}-name`)?.focus({ preventScroll: true }), reduce ? 0 : 650);
}

export function CtaButton({
  target,
  children,
  className = "btn",
}: {
  target: "hero" | "cta";
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={target === "hero" ? "#hero-form" : "#cta-form"}
      onClick={(e) => {
        e.preventDefault();
        scrollToForm(target);
      }}
    >
      {children}
    </a>
  );
}

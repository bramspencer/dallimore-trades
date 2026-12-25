"use client";

import type { ReactNode } from "react";

export type FormTarget = "hero" | "cta" | "nearest";

/** Smooth-scrolls to a form, then focuses its first field.
 *  "hero" → the hero form, "cta" → the CTA block form, "nearest" → whichever is closer
 *  (the floating phone button). A form that's hidden (display:none) is skipped. */
export function scrollToForm(target: FormTarget) {
  const shown = (id: string) => {
    const el = document.getElementById(`${id}-card`);
    return el && el.offsetParent !== null ? el : null;
  };
  let id = target === "hero" && shown("hero-form") ? "hero-form" : "cta-form";
  if (target === "nearest") {
    const hero = shown("hero-form");
    const cta = shown("cta-form");
    const dist = (el: HTMLElement | null) => (el ? Math.abs(el.getBoundingClientRect().top) : Infinity);
    id = dist(hero) <= dist(cta) ? "hero-form" : "cta-form";
  }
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
  target: FormTarget;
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

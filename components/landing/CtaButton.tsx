"use client";

import type { ReactNode } from "react";
import { Icon } from "./Icon";

/** Smooth-scrolls to a form, then focuses its first field.
 *  Hero CTA → hero form. Every other CTA → the CTA block form. */
export function scrollToForm(target: "hero" | "cta") {
  const id = target === "hero" ? "hero-form" : "cta-form";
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
  arrow = true,
}: {
  target: "hero" | "cta";
  children: ReactNode;
  className?: string;
  arrow?: boolean;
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
      {arrow && <Icon name="arrow" />}
    </a>
  );
}

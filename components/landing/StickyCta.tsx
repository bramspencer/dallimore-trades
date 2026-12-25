"use client";

import { useEffect, useState } from "react";
import type { LandingContent } from "@/content/types";
import { CtaButton } from "./CtaButton";

/** Floating CTA (phones only, via CSS). Every section also has its own button, so this one
 *  steps aside whenever a section button or the CTA block form is on screen: there is
 *  always exactly one button within reach, never two side by side. */
export function StickyCta({ c }: { c: LandingContent }) {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const targets = [...document.querySelectorAll<HTMLElement>(".cta-inline, #cta-form-card")];
    if (targets.length === 0) return setHidden(false);
    const onScreen = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) onScreen.add(en.target);
          else onScreen.delete(en.target);
        }
        setHidden(onScreen.size > 0);
      },
      // The bottom 96px is where this button sits: a section button there counts as off screen.
      { rootMargin: "0px 0px -96px 0px", threshold: 0 },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);
  return (
    <CtaButton target="cta" className={`btn sticky-cta${hidden ? " is-hidden" : ""}`}>
      {c.stickyCta}
    </CtaButton>
  );
}

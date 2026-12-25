"use client";

import { useEffect, useState } from "react";
import type { LandingContent } from "@/content/types";
import { CtaButton } from "./CtaButton";

/** Floating CTA (phones only, via CSS). Always visible except while either lead form
 *  (under the hero, or in the CTA block) is on screen. */
export function StickyCta({ c }: { c: LandingContent }) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const forms = [...document.querySelectorAll<HTMLElement>("#hero-form-card, #cta-form-card")];
    const onScreen = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) onScreen.add(en.target);
          else onScreen.delete(en.target);
        }
        setHidden(onScreen.size > 0);
      },
      { threshold: 0 },
    );
    forms.forEach((f) => io.observe(f));
    return () => io.disconnect();
  }, []);
  return (
    <CtaButton target="nearest" className={`btn sticky-cta${hidden ? " is-hidden" : ""}`}>
      {c.stickyCta}
    </CtaButton>
  );
}

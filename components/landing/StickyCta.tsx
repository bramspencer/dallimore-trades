"use client";

import { useEffect, useState } from "react";
import type { LandingContent } from "@/content/types";
import { CtaButton } from "./CtaButton";

/** Floating CTA (phones only, via CSS). Always visible except while either lead form
 *  or the hero button is on screen (so it never doubles up with them). */
export function StickyCta({ c }: { c: LandingContent }) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const watched = [...document.querySelectorAll<HTMLElement>("#hero-form-card, #cta-form-card, .hero .cta-inline")];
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
    watched.forEach((f) => io.observe(f));
    return () => io.disconnect();
  }, []);
  return (
    <CtaButton target="nearest" className={`btn sticky-cta${hidden ? " is-hidden" : ""}`}>
      {c.stickyCta}
    </CtaButton>
  );
}

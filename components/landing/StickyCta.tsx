"use client";

import { useEffect, useState } from "react";
import type { LandingContent } from "@/content/types";
import { CtaButton } from "./CtaButton";

/** Floating CTA (mobile only, via CSS). Hidden while the CTA block form is on screen. */
export function StickyCta({ c }: { c: LandingContent }) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const card = document.getElementById("cta-form-card");
    if (!card) return;
    const io = new IntersectionObserver(([en]) => setHidden(en.isIntersecting), { threshold: 0.15 });
    io.observe(card);
    return () => io.disconnect();
  }, []);
  return (
    <CtaButton target="cta" className={`btn sticky-cta${hidden ? " is-hidden" : ""}`}>
      {c.stickyCta}
    </CtaButton>
  );
}

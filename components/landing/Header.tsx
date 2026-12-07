"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { LandingContent } from "@/content/types";
import { CtaButton } from "./CtaButton";
import { Icon, initials } from "./Icon";

/** SECTION: Header. Beige over the hero (dark logo); turns navy once you scroll (light logo).
 *  `simple` drops the quote button, for pages without a form (thank-you). */
export function Header({ c, simple = false }: { c: LandingContent; simple?: boolean }) {
  const b = c.brand;
  const sentinel = useRef<HTMLSpanElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [noLogo, setNoLogo] = useState(false);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([en]) => setScrolled(!en.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <span className="header-sentinel" ref={sentinel} aria-hidden="true" />
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container">
          <a className={`wordmark${noLogo ? " no-logo" : ""}`} href={simple ? "#thanks" : "#main"} aria-label={`${b.name} home`}>
            {/* SVG logos: served as-is (no image optimisation needed) */}
            <Image className="logo-img logo-dark" src={b.logoDark} alt="" width={351} height={103} priority unoptimized onError={() => setNoLogo(true)} />
            <Image className="logo-img logo-light" src={b.logo} alt="" width={351} height={103} priority unoptimized onError={() => setNoLogo(true)} />
            <span className="wordmark-text">
              <span className="mark" aria-hidden="true">{initials(b.name)}</span>
              {b.name} <small>{b.descriptor}</small>
            </span>
          </a>
          <div className="header-right">
            <a className="header-phone" href={b.phoneHref}>
              <Icon name="phone" />
              <span>
                {b.phone}
                {b.phoneNote && <small>{b.phoneNote}</small>}
              </span>
            </a>
            {!simple && (
              <CtaButton target="cta" className="btn header-cta" arrow={false}>
                {c.primaryCta}
              </CtaButton>
            )}
          </div>
        </div>
      </header>
    </>
  );
}

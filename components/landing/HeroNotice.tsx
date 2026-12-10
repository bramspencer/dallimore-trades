"use client";
import { useEffect, useState } from "react";

/** Availability pill above the hero eyebrow, with a pulsing dot.
 *  Hides itself once `until` has passed, so a dated message never goes stale
 *  (pages are pre-built, so this has to be checked in the visitor's browser). */
export function HeroNotice({ text, until }: { text: string; until: string }) {
  const [expired, setExpired] = useState(false);
  useEffect(() => {
    setExpired(Date.now() > new Date(`${until}T23:59:59+11:00`).getTime());
  }, [until]);
  if (expired) return null;
  return (
    <p className="hero-notice">
      <span className="pulse" aria-hidden="true" />
      {text}
    </p>
  );
}

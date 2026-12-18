import type { LandingContent } from "./types";
import { AREAS, clone, type Area } from "./areas";
import { carpentry } from "./carpentry";

/* Carpentry area pages: /carpentry/<key>. /carpentry stays the hub (whole service area).
   Every variant is the hub with only the place-name copy swapped, so each page
   mentions its own area and nothing else (same approach as the painting pages). */

function carpentryFor(a: Area): LandingContent {
  const c = clone(carpentry);
  c.meta = {
    title: `Carpentry ${a.label} – Dallimore Trades`,
    description: `Custom carpentry in ${a.noun}: decks, doors, kitchens, wardrobes and heritage work. One in-house team, one fixed price. Fully licensed and insured.`,
  };
  c.hero.eyebrow = `${a.label} carpentry`;
  c.solution.subheadline = `Dallimore Trades is ${a.possessive} trusted carpentry team.`;
  c.solution.paragraphs = c.solution.paragraphs.map((p) =>
    p.replace("hundreds of homeowners across Geelong, the Bellarine and Surf Coast", `hundreds of homeowners across ${a.noun}`),
  );
  c.differentiator.headline = `Why ${a.label} homeowners choose one team over many`;
  c.differentiator.us = c.differentiator.us.map((s) => (s.startsWith("A locally based team") ? `A locally based team, ${a.here}` : s));
  c.final.headline = `Speak with the carpenters ${a.noun} trusts.`;
  c.faq.items = c.faq.items.map((f) =>
    f.q.startsWith("What suburbs do you service")
      ? { q: "What areas do you service?", a: `We service ${a.noun} and the surrounding suburbs.` }
      : f,
  );
  return c;
}

export const carpentryLocations: Record<string, LandingContent> = {
  geelong: carpentryFor(AREAS.geelong),
  bellarine: carpentryFor(AREAS.bellarine),
  "surf-coast": carpentryFor(AREAS["surf-coast"]),
};

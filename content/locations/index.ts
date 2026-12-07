import type { LandingContent } from "../types";
import { AREAS, clone, type Area } from "../areas";
import { geelong } from "./geelong";

/* Bathroom location pages. The key is the URL segment: /bathroom-renovations/<key>.
   Bellarine and Surf Coast are the Geelong page with the place names swapped (see bathroomFor).
   To add an area: add it to content/areas.ts and register it below. */

function bathroomFor(a: Area): LandingContent {
  const c = clone(geelong);
  c.meta = {
    title: `Bathroom Renovations ${a.label} – Dallimore Trades`,
    description: `${a.label} bathroom renovations, designed and built by one in-house team in 4–6 weeks. One fixed price, backed by a 7-year workmanship guarantee.`,
  };
  c.hero.eyebrow = `${a.label} bathroom renovations`;
  c.hero.subheadline = a.statsNamed
    ? geelong.hero.subheadline
    : "We design and build your new bathroom with one in-house team, in 4–6 weeks. 130+ bathrooms completed, each backed by a 7-year workmanship guarantee.";
  c.solution.subheadline = `Dallimore Trades is ${a.possessive} dedicated bathroom renovation team.`;
  c.solution.paragraphs = c.solution.paragraphs.map((p) =>
    a.statsNamed ? p : p.replace("more than 130 homeowners across Geelong have", "more than 130 homeowners have"),
  );
  c.differentiator.headline = `Why ${a.label} homeowners choose one team over many`;
  return c;
}

export const locations: Record<string, LandingContent> = {
  geelong: bathroomFor(AREAS.geelong),
  bellarine: bathroomFor(AREAS.bellarine),
  "surf-coast": bathroomFor(AREAS["surf-coast"]),
};

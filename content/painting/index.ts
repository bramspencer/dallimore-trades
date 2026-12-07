import type { LandingContent } from "../types";
import { AREAS, clone, type Area } from "../areas";
import { painting } from "./geelong";

/* Painting pages. /painting is the hub (whole service area); /painting/<key> are the area pages.
   Every variant is the Geelong page with only the place-name copy swapped. */

const EYEBROW = "interior & exterior painting";

function paintingFor(a: Area): LandingContent {
  const c = clone(painting);
  c.meta = {
    title: `Painting ${a.label} – Dallimore Trades`,
    description: `${a.label} interior and exterior painting by one in-house team. Fixed price, premium paints, colour advice included. Fully licensed and insured.`,
  };
  c.hero.eyebrow = `${a.label} ${EYEBROW}`;
  c.hero.subheadline = a.statsNamed
    ? painting.hero.subheadline
    : "Interior and exterior painting by one in-house team, with premium paints and colour advice included. 100+ homes painted, fully licensed and insured.";
  c.solution.subheadline = `Dallimore Trades is ${a.possessive} dedicated interior and exterior painting specialists.`;
  c.differentiator.headline = `Why ${a.label} homeowners choose one team over many`;
  c.differentiator.us = c.differentiator.us.map((s) => (s.startsWith("A locally based team") ? `A locally based team, ${a.here}` : s));
  c.final.headline = `Speak with the painters ${a.noun} trusts.`;
  c.solution.gallery = c.solution.gallery.map((g) => ({ ...g, alt: g.alt.replace("a Geelong weatherboard", "a weatherboard") }));
  return c;
}

/** /painting: the whole service area, for broad and "near me" campaigns. */
function paintingHub(): LandingContent {
  const c = paintingFor(AREAS.geelong);
  c.meta = {
    title: "Painting – Dallimore Trades",
    description: "Interior and exterior painting across Geelong, the Bellarine and the Surf Coast. One in-house team, one fixed price, premium paints and colour advice included.",
  };
  c.hero.eyebrow = `Geelong, Bellarine & Surf Coast ${EYEBROW}`;
  c.hero.subheadline =
    "Interior and exterior painting by one in-house team, with premium paints and colour advice included. 100+ homes painted across Geelong, the Bellarine and the Surf Coast, fully licensed and insured.";
  c.solution.subheadline = "Dallimore Trades is a dedicated interior and exterior painting team across Geelong, the Bellarine and the Surf Coast.";
  c.differentiator.headline = "Why Geelong, Bellarine and Surf Coast homeowners choose one team over many";
  c.differentiator.us = c.differentiator.us.map((s) =>
    s.startsWith("A locally based team") ? "A locally based team covering Geelong, the Bellarine and the Surf Coast" : s,
  );
  c.final.headline = "Speak with the painters locals trust.";
  // Area pages stay single-place; only the hub lists the whole service area.
  const at = c.faq.items.findIndex((f) => f.q.startsWith("Can I get a quote"));
  c.faq.items.splice(at < 0 ? c.faq.items.length : at, 0, {
    q: "What areas do you service?",
    a: "All of Greater Geelong, the Bellarine Peninsula and the Surf Coast.",
  });
  return c;
}

export const paintingHubContent = paintingHub();

export const paintingLocations: Record<string, LandingContent> = {
  geelong: paintingFor(AREAS.geelong),
  bellarine: paintingFor(AREAS.bellarine),
  "surf-coast": paintingFor(AREAS["surf-coast"]),
};

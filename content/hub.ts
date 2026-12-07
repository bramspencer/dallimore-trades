import type { LandingContent } from "./types";
import { clone } from "./areas";
import { geelong } from "./locations/geelong";

/* Generic bathroom renovations hub: /bathroom-renovations (broad and "near me" campaigns).
   The Geelong page with the place-name copy widened to the whole service area. */

const AREA = "Geelong, Bellarine and the Surf Coast";

function bathroomHub(): LandingContent {
  const c = clone(geelong);
  c.meta = {
    title: "Bathroom Renovations – Dallimore Trades",
    description: `Bathroom renovations across ${AREA}, designed and built by one in-house team in 4–6 weeks. One fixed price, backed by a 7-year workmanship guarantee.`,
  };
  c.hero.eyebrow = "Geelong, Bellarine & Surf Coast bathroom renovations";
  c.hero.subheadline = `We design and build your new bathroom with one in-house team, in 4–6 weeks. 130+ bathrooms completed across ${AREA}, each backed by a 7-year workmanship guarantee.`;
  c.solution.subheadline = `Dallimore Trades is a dedicated bathroom renovation team across ${AREA}.`;
  c.solution.paragraphs = c.solution.paragraphs.map((p) =>
    p.replace("more than 130 homeowners across Geelong have", `more than 130 homeowners across ${AREA} have`),
  );
  c.differentiator.headline = "Why Geelong, Bellarine and Surf Coast homeowners choose one team over many";
  // Area pages stay single-place; only the hub lists the whole service area.
  const at = c.faq.items.findIndex((f) => f.q.startsWith("What makes Dallimore Trades different"));
  c.faq.items.splice(at < 0 ? c.faq.items.length : at, 0, {
    q: "What suburbs do you service?",
    a: "All of Greater Geelong, the Bellarine Peninsula and the Surf Coast.",
  });
  return c;
}

export const hub = bathroomHub();

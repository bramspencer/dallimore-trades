import type { LandingContent } from "@/content/types";
import { BeforeAfter } from "./BeforeAfter";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Problem } from "./Problem";
import { Reviews } from "./Reviews";
import { CtaBlock, Differentiator, Faq, Final, Projects } from "./Sections";
import { Solution, TeamBand } from "./Solution";
import { StickyCta } from "./StickyCta";

/** The full landing page, in section order. Every location page renders this with its own content. */
export function LandingPage({ c }: { c: LandingContent }) {
  return (
    <>
      <Header c={c} />
      <main id="main">
        <Hero c={c} />
        <BeforeAfter c={c} />
        <Problem c={c} />
        <Solution c={c} />
        <TeamBand c={c} />
        <Reviews c={c} />
        <Projects c={c} />
        <Differentiator c={c} />
        <CtaBlock c={c} />
        <Faq c={c} />
        <Final c={c} />
      </main>
      <StickyCta c={c} />
    </>
  );
}

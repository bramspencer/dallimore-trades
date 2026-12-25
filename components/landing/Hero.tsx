import type { LandingContent } from "@/content/types";
import { HeroNotice } from "./HeroNotice";
import { LeadForm } from "./LeadForm";
import { ContactRow, GoogleRating, InlineCta } from "./Shared";

/** SECTION: Hero. Text left (3/5), lead form right (2/5). On phones (CSS): John's contact row sits above the hero button and the form drops to the end, under the trust stats. */
export function Hero({ c }: { c: LandingContent }) {
  const h = c.hero;
  return (
    <section className="section hero bg-l2" id="hero" aria-labelledby="hero-title">
      <div className="container split split-32">
        <div>
          {h.notice && <HeroNotice text={h.notice.text} until={h.notice.until} />}
          <p className="eyebrow">{h.eyebrow}</p>
          <h1 className="h-major hero-title" id="hero-title">
            {h.headline.split("\n").map((line, i) => (
              <span className="hl-line" key={i}>{line} </span>
            ))}
          </h1>
          <p className="sub">{h.subheadline}</p>
          <GoogleRating c={c} />
          <ContactRow c={c} className="hero-contact" />
          <InlineCta c={c} target="hero" />
          <div className="trust">
            {h.trust.map((t) => (
              <div key={t.value + t.label}>
                <b>{t.value}</b>
                <span>{t.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-form-wrap">
          <LeadForm c={c} id="hero-form" level={2} />
        </div>
      </div>
    </section>
  );
}

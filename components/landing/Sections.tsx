import Image from "next/image";
import type { LandingContent } from "@/content/types";
import { SHOW_PLACEHOLDER_LABELS as LABELS } from "@/lib/env";
import { Icon } from "./Icon";
import { AnchorAlias, InlineCta } from "./Shared";
import { LeadForm } from "./LeadForm";

/** SECTION: Differentiator. Full-bleed photo, headline, Dallimore card (leads) overlapping the "others" card. */
export function Differentiator({ c }: { c: LandingContent }) {
  const d = c.differentiator;
  return (
    <>
    <AnchorAlias id="why-us" />
    <section className={`section diff${d.photo ? " has-photo" : ""}`} id="differentiator" aria-labelledby="diff-title">
      {d.photo ? (
        <div className="diff-bg"><Image src={d.photo} alt="" fill sizes="100vw" /></div>
      ) : (
        LABELS && <span className="diff-label">Differentiator background photo</span>
      )}
      <div className="container">
        <h2 className="h-major" id="diff-title">{d.headline}</h2>
        <div className="compare">
          <div className="card-us">
            <h3>{d.usTitle}</h3>
            <ul>{d.us.map((x) => <li key={x}><Icon name="tick" /><span>{x}</span></li>)}</ul>
          </div>
          <div className="card-other">
            <h3>{d.otherTitle}</h3>
            <ul>{d.other.map((x) => <li key={x}><Icon name="cross" /><span>{x}</span></li>)}</ul>
          </div>
        </div>
        <div className="center"><InlineCta c={c} /></div>
      </div>
    </section>
    </>
  );
}

/** SECTION: CTA block. What you get in the consultation (left), the same lead form as the hero (right). */
export function CtaBlock({ c }: { c: LandingContent }) {
  const b = c.ctaBlock;
  return (
    <>
    <AnchorAlias id="enquiry" />
    <section className="section cta-block bg-l1" id="quote" aria-labelledby="cta-title">
      <div className="container split split-32">
        <div>
          <h2 className="h-major" id="cta-title">{b.headline}</h2>
          {b.intro && <p className="intro">{b.intro}</p>}
          <ol className="outcomes">
            {b.outcomes.map((o, i) => (
              <li key={o.title}>
                <span className="num" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{o.title}</h3>
                  <p>{o.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="note"><Icon name="lock" /><span>{b.note}</span></p>
        </div>
        <div>
          <LeadForm c={c} id="cta-form" level={3} />
        </div>
      </div>
    </section>
    </>
  );
}

/** SECTION: Projects we were built for (optional). Alternating photo + outlined card rows. */
export function Projects({ c }: { c: LandingContent }) {
  const p = c.projects;
  if (!p) return null;
  return (
    <section className="section projects bg-l1" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="center">
          <h2 className="h-major" id="projects-title">{p.headline}</h2>
          <p className="sub projects-sub">{p.subheadline}</p>
        </div>
        <div className="project-list">
          {p.items.map((it, i) => (
            <article className={`project${i % 2 ? " is-flipped" : ""}`} key={it.title}>
              <div className="project-img">
                <Image src={it.image} alt={it.alt} fill sizes="(max-width: 1023px) 100vw, 560px" />
              </div>
              <div className="project-card">
                <h3>{it.title}</h3>
                <p>{it.body}</p>
                {it.href && it.linkText && <a className="btn-outline" href={it.href}>{it.linkText}</a>}
              </div>
            </article>
          ))}
        </div>
        <div className="center"><InlineCta c={c} /></div>
      </div>
    </section>
  );
}

/** SECTION: FAQ. Accessible accordion on Dallimore navy. Blank lines in an answer split paragraphs. */
export function Faq({ c }: { c: LandingContent }) {
  const f = c.faq;
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <h2 className="h-major" id="faq-title">{f.headline}</h2>
        <div className="faq-list">
          {f.items.map((it) => (
            <details key={it.q}>
              <summary>
                {it.q}
                <Icon name="plus" />
              </summary>
              <div className="ans">
                {it.a.split(/\n\n+/).map((t) => <p key={t.slice(0, 32)}>{t}</p>)}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** SECTION: Final. Navy-to-photo fade, white headline, CTA. */
export function Final({ c }: { c: LandingContent }) {
  const f = c.final;
  return (
    <section className="section final center" id="final" aria-labelledby="final-title">
      {f.photo && <div className="final-bg"><Image src={f.photo} alt="" fill sizes="100vw" style={f.photoY ? { objectPosition: `center ${f.photoY}` } : undefined} /></div>}
      <div className="container">
        <h2 className="h-major" id="final-title">{f.headline}</h2>
        <p className="sub">{f.subheadline}</p>
        <InlineCta c={c} />
      </div>
    </section>
  );
}

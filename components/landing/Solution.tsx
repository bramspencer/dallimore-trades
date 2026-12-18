import Image from "next/image";
import type { LandingContent } from "@/content/types";
import { SHOW_PLACEHOLDER_LABELS as LABELS } from "@/lib/env";
import { Icon } from "./Icon";
import { AnchorAlias, InlineCta } from "./Shared";

/** SECTION: Solution. Text left, "Why people are choosing…" panel right, infinite-scroll gallery below.
 *  The team photo shows inline here on mobile; desktop shows it in <TeamBand>. */
export function Solution({ c }: { c: LandingContent }) {
  const s = c.solution;
  return (
    <section className="section solution bg-l1" id="solution" aria-labelledby="solution-title">
      <div className="container split split-32">
        <div>
          <h2 className="h-major" id="solution-title">{s.headline}</h2>
          <p className="sub">{s.subheadline}</p>
          {s.paragraphs.map((t) => <p className="para" key={t.slice(0, 32)}>{t}</p>)}
          <InlineCta c={c} />
        </div>
        <div className="solution-side">
          <figure className="team-photo team-inline">
            {s.teamPhoto ? (
              <Image src={s.teamPhoto} alt={s.teamPhotoAlt} width={1800} height={1200} sizes="100vw" />
            ) : (
              <div className="photo-slot team-slot" role="img" aria-label={s.teamPhotoAlt}>{LABELS && <span>Team photo</span>}</div>
            )}
          </figure>
          <div className="panel">
            <h3 className="panel-head">{s.reasonsTitle}</h3>
            {s.reasons.map((r) => (
              <div className="reason" key={r.title}>
                <Icon name={r.icon} />
                <div>
                  <h4>{r.title}</h4>
                  <p>{r.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* COMPONENT: Gallery (infinite scroll; the duplicate set is aria-hidden for a seamless loop). Hidden when empty. */}
      {/* Pages with no before/afters (e.g. carpentry) have no #our-work section, so the sitelink anchors to the gallery instead. */}
      {s.gallery.length > 0 && c.beforeAfter.items.length === 0 && <AnchorAlias id="our-work" />}
      {s.gallery.length > 0 && <div className="gallery" role="region" aria-label="Project gallery">
        <div className="gallery-track">
          {[0, 1].map((dup) =>
            s.gallery.map((g) => (
              <figure className="gallery-item" key={`${dup}-${g.src}`} aria-hidden={dup ? true : undefined}>
                <Image src={g.src} alt={dup ? "" : g.alt} fill sizes="(max-width: 1023px) 42vw, 20vw" />
              </figure>
            )),
          )}
        </div>
      </div>}
      {/* COMPONENT: Services grid (optional) */}
      {s.services && (
        <div className="container services">
          <h2 className="h-major center">{s.services.headline}</h2>
          <ul className="service-grid">
            {s.services.items.map((it) => (
              <li className="service-card" key={it.title}>
                {it.icon && <Icon name={it.icon} />}
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/** SECTION: Team band (desktop only): full-width team photo straight after the Solution section. */
export function TeamBand({ c }: { c: LandingContent }) {
  const s = c.solution;
  return (
    <section className="team-band" id="team-band" aria-label={`The ${c.brand.name} team`}>
      {s.teamPhoto ? (
        <Image src={s.teamPhoto} alt={s.teamPhotoAlt} fill sizes="100vw" />
      ) : (
        <div className="team-band-ph" role="img" aria-label={s.teamPhotoAlt}>{LABELS && <span>Team photo (full width)</span>}</div>
      )}
    </section>
  );
}

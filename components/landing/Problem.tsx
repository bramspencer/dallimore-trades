import Image from "next/image";
import type { LandingContent } from "@/content/types";
import { SHOW_PLACEHOLDER_LABELS as LABELS } from "@/lib/env";
import { Icon } from "./Icon";
import { InlineCta } from "./Shared";
import { LoopVideo } from "./LoopVideo";

/** SECTION: Problem. Headline, three problems (plain list, warning icons), CTA; photo right. */
export function Problem({ c }: { c: LandingContent }) {
  const p = c.problem;
  return (
    <section className="section bg-l2" id="problem" aria-labelledby="problem-title">
      <div className="container split">
        <div>
          <h2 className="h-major" id="problem-title">{p.headline}</h2>
          <p className="sub">{p.subheadline}</p>
          <ul className="problems">
            {p.points.map((pt) => (
              <li key={pt.title}>
                <Icon name="warning" />
                <div>
                  <h3>{pt.title}</h3>
                  <p>{pt.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <InlineCta c={c} />
        </div>
        {p.video ? (
          <LoopVideo className="problem-photo" src={p.video} poster={p.videoPoster} label={p.photoAlt} />
        ) : p.photo ? (
          <Image className="problem-photo" src={p.photo} alt={p.photoAlt} width={1400} height={1750} sizes="(max-width: 1023px) 100vw, 600px" />
        ) : (
          <div className="photo-slot" role="img" aria-label={p.photoAlt}>{LABELS && <span>{p.photoNote}</span>}</div>
        )}
      </div>
    </section>
  );
}

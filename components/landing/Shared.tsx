import Image from "next/image";
import type { LandingContent } from "@/content/types";
import { SHOW_PLACEHOLDER_LABELS as LABELS } from "@/lib/env";
import { Stars, initials } from "./Icon";
import { CtaButton } from "./CtaButton";

/** Google rating line: official G logo (as supplied), 5 stars, "[rating] stars on Google". */
export function GoogleRating({ c }: { c: LandingContent }) {
  return (
    <div className="g-rating">
      {c.form.googleLogo ? (
        // Google's official full-colour "G", embedded exactly as supplied. Never redraw or recolour.
        <span className="g-logo" aria-hidden="true" dangerouslySetInnerHTML={{ __html: c.form.googleLogo }} />
      ) : (
        <span className="g-slot" aria-hidden="true">{LABELS && "G logo"}</span>
      )}
      <Stars n={5} />
      <span>
        <b>{c.reviews.rating}</b> {c.form.ratingLine}
      </span>
    </div>
  );
}

/** "John Dallimore, Founder & Director, will contact you…" with headshot. Used in both forms and the mobile hero. */
/** Extra anchor name for the section that follows, e.g. #enquiry for the quote section,
 *  so ad sitelinks keep working. Zero-height, sits at the section's top edge. */
export function AnchorAlias({ id }: { id: string }) {
  return <span id={id} className="anchor-alias" aria-hidden="true" />;
}

export function ContactRow({ c, className = "" }: { c: LandingContent; className?: string }) {
  const p = c.form.contact;
  return (
    <div className={`contact ${className}`.trim()}>
      <div className="avatar">
        {p.photo ? <Image src={p.photo} alt={p.name} fill sizes="60px" /> : <span aria-hidden="true">{initials(p.name)}</span>}
      </div>
      <p>
        <b>{p.name}</b>, {p.role}, {p.line}
      </p>
    </div>
  );
}

/** In-section CTA (hidden on mobile, where the floating CTA takes over). */
export function InlineCta({ c, target = "cta" }: { c: LandingContent; target?: "hero" | "cta" }) {
  return (
    <div className="cta-row cta-inline">
      <CtaButton target={target}>{c.primaryCta}</CtaButton>
    </div>
  );
}

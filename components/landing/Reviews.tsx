"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { LandingContent, Review } from "@/content/types";
import { Stars, initials } from "./Icon";
import { InlineCta } from "./Shared";

/* Reviews come from the page's content file. To show live Google reviews instead, add a server
   route that calls the Places API (key and Place ID in env vars) and pass its results in here. */

/** "Sarah, Newtown" → name in bold, suburb on the line below. */
function Who({ r, id }: { r: Review; id?: string }) {
  const [name, ...rest] = r.author_name.split(",");
  const place = rest.join(",").trim();
  return (
    <div className="who">
      <b id={id}>{name.trim()}</b>
      {place && <span>{place}</span>}
    </div>
  );
}

function Card({ r, i, dup, clamped, onMore }: { r: Review; i: number; dup: boolean; clamped: boolean; onMore: (i: number) => void }) {
  return (
    <article className="rcard" data-review={i} aria-hidden={dup ? true : undefined}>
      <header>
        <span className="ini" aria-hidden="true">{initials(r.author_name)}</span>
        <Who r={r} />
      </header>
      <Stars n={r.rating} />
      <p className="rtext">{r.text}</p>
      <button type="button" className="read-more" tabIndex={dup ? -1 : undefined} hidden={!clamped} onClick={() => onMore(i)}>
        Read more<span className="sr-only"> of {r.author_name}&apos;s review</span>
      </button>
    </article>
  );
}

/** SECTION: Trust. Rating summary, infinite marquee of reviews (3-line clamp + "Read more" modal), CTA. */
export function Reviews({ c }: { c: LandingContent }) {
  const rv = c.reviews;
  const items = rv.items;
  const [open, setOpen] = useState<Review | null>(null);
  const [clamped, setClamped] = useState<ReadonlySet<number>>(new Set());
  const dlg = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  // Show "Read more" only on reviews whose text is actually cut off by the 3-line clamp.
  // Measured on the first copy of each card; re-measured when fonts load or the width changes.
  const measure = useCallback(() => {
    const next = new Set<number>();
    track.current?.querySelectorAll<HTMLElement>(".rcard:not([aria-hidden]) .rtext").forEach((t) => {
      const i = Number(t.closest<HTMLElement>(".rcard")?.dataset.review);
      if (t.scrollHeight > t.clientHeight + 1) next.add(i);
    });
    setClamped((prev) => (prev.size === next.size && [...next].every((i) => prev.has(i)) ? prev : next));
  }, []);
  useEffect(() => {
    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    return () => ro.disconnect();
  }, [items, measure]);

  const onMore = (i: number) => {
    lastTrigger.current = document.activeElement as HTMLElement;
    setOpen(items[i]);
  };
  useEffect(() => {
    if (open) dlg.current?.showModal();
  }, [open]);

  return (
    <section className="section bg-l2" id="trust" aria-labelledby="trust-title">
      <div className="container center">
        <h2 className="h-major" id="trust-title">{rv.headline}</h2>
        <div className="rating-sum">
          <b>{rv.rating}</b>
          <Stars n={5} />
          <span>from Google</span>
        </div>
      </div>
      <div className={`marquee${open ? " is-paused" : ""}`} role="region" aria-label="Customer reviews">
        <div className="track" ref={track}>
          {[false, true].map((dup) => items.map((r, i) => <Card key={`${dup}-${i}`} r={r} i={i} dup={dup} clamped={clamped.has(i)} onMore={onMore} />))}
        </div>
      </div>
      <div className="container center"><InlineCta c={c} /></div>

      {/* COMPONENT: Review modal (full review text) */}
      <dialog
        className="rdialog"
        ref={dlg}
        aria-labelledby="review-dialog-name"
        onClick={(e) => {
          if (e.target === dlg.current) dlg.current?.close();
        }}
        onClose={() => {
          setOpen(null);
          lastTrigger.current?.focus({ preventScroll: true });
        }}
      >
        {open && (
          <div className="rdialog-inner">
            <button type="button" className="dlg-close" aria-label="Close review" onClick={() => dlg.current?.close()}>
              <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path className="l" d="M6.5 6.5l11 11M17.5 6.5l-11 11" /></svg>
            </button>
            <header>
              <span className="ini" aria-hidden="true">{initials(open.author_name)}</span>
              <Who r={open} id="review-dialog-name" />
            </header>
            <div className="dlg-stars"><Stars n={open.rating} /></div>
            <p className="dlg-text">{open.text}</p>
          </div>
        )}
      </dialog>
    </section>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { LandingContent, Review } from "@/content/types";
import { Stars, initials } from "./Icon";
import { InlineCta } from "./Shared";

/* Live Google Business Profile reviews go here: fetch from a server route
   (Places API, Place ID in an env var, key kept server-side) and return Review[].
   Until then the sample reviews in the content file are used. */
async function fetchGoogleReviews(fallback: Review[]): Promise<Review[]> {
  // const res = await fetch("/api/google-reviews"); if (res.ok) return (await res.json()).reviews;
  return fallback;
}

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

function Card({ r, i, dup, onMore }: { r: Review; i: number; dup: boolean; onMore: (i: number) => void }) {
  return (
    <article className="rcard" aria-hidden={dup ? true : undefined}>
      <header>
        <span className="ini" aria-hidden="true">{initials(r.author_name)}</span>
        <Who r={r} />
      </header>
      <Stars n={r.rating} />
      <p className="rtext">{r.text}</p>
      <button type="button" className="read-more" data-review={i} tabIndex={dup ? -1 : undefined} hidden onClick={() => onMore(i)}>
        Read more<span className="sr-only"> of {r.author_name}&apos;s review</span>
      </button>
    </article>
  );
}

/** SECTION: Trust. Rating summary, infinite marquee of reviews (3-line clamp + "Read more" modal), CTA. */
export function Reviews({ c }: { c: LandingContent }) {
  const rv = c.reviews;
  const [items, setItems] = useState<Review[]>(rv.items);
  const [open, setOpen] = useState<Review | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const marquee = useRef<HTMLDivElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    fetchGoogleReviews(rv.items).then(setItems);
  }, [rv.items]);

  // Show "Read more" only on reviews that are actually cut off.
  const markClamped = useCallback(() => {
    track.current?.querySelectorAll<HTMLElement>(".rcard").forEach((card) => {
      const t = card.querySelector<HTMLElement>(".rtext");
      const b = card.querySelector<HTMLButtonElement>(".read-more");
      if (t && b) b.hidden = t.scrollHeight <= t.clientHeight + 1;
    });
  }, []);
  useEffect(() => {
    markClamped();
    document.fonts?.ready.then(markClamped);
    const ro = new ResizeObserver(markClamped);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, [items, markClamped]);

  const onMore = (i: number) => {
    lastTrigger.current = document.activeElement as HTMLElement;
    setOpen(items[i]);
  };
  useEffect(() => {
    if (!open) return;
    marquee.current?.classList.add("is-paused");
    dlg.current?.showModal();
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
      <div className="marquee" role="region" aria-label="Customer reviews" ref={marquee}>
        <div className="track" ref={track}>
          {[false, true].map((dup) => items.map((r, i) => <Card key={`${dup}-${i}`} r={r} i={i} dup={dup} onMore={onMore} />))}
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
          marquee.current?.classList.remove("is-paused");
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

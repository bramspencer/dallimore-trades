"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import type { LandingContent } from "@/content/types";
import { SHOW_PLACEHOLDER_LABELS as LABELS } from "@/lib/env";
import { AnchorAlias, InlineCta } from "./Shared";

type Item = LandingContent["beforeAfter"]["items"][number];

/** One before/after slider. Drag the gold knob (mouse or touch) or use the arrow keys.
 *  Before is greyscale unless the section opts out (colourBefore). */
function Slider({ it }: { it: Item }) {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const set = (v: number) => setPos(Math.max(0, Math.min(100, v)));
  const fromX = (x: number) => {
    const r = box.current?.getBoundingClientRect();
    if (r) set(((x - r.left) / r.width) * 100);
  };
  const layer = (src: string, kind: "Before" | "After") =>
    src ? (
      <Image src={src} alt={`${kind}: ${it.caption} project`} fill sizes="(max-width: 600px) 100vw, (max-width: 1023px) 50vw, 400px" draggable={false} />
    ) : (
      <div className={`ba-ph ba-ph-${kind.toLowerCase()}`}>{LABELS && <span>{kind} photo</span>}</div>
    );

  return (
    <figure className="ba-item">
      <div className={`ba${dragging ? " is-dragging" : ""}`} ref={box} style={{ "--pos": `${pos}%` } as CSSProperties}>
        <div className="ba-layer ba-after">{layer(it.after, "After")}</div>
        <div className="ba-layer ba-before">{layer(it.before, "Before")}</div>
        <span className="ba-tag ba-tag-before" aria-hidden="true">Before</span>
        <span className="ba-tag ba-tag-after" aria-hidden="true">After</span>
        <div className="ba-handle" aria-hidden="true">
          <span
            className="ba-knob"
            onPointerDown={(e) => {
              if (e.button > 0) return;
              e.preventDefault();
              e.currentTarget.setPointerCapture(e.pointerId);
              setDragging(true);
            }}
            onPointerMove={(e) => dragging && fromX(e.clientX)}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            onLostPointerCapture={() => setDragging(false)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 7-5 5 5 5M15 7l5 5-5 5" /></svg>
          </span>
        </div>
        <input
          className="ba-range"
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => set(Number(e.target.value))}
          aria-label={`Before and after slider, ${it.caption}. Left shows before, right shows after.`}
        />
      </div>
      <figcaption>{it.caption}</figcaption>
    </figure>
  );
}

/** SECTION: Before & Afters. Desktop shows 3, mobile the first 2. */
export function BeforeAfter({ c }: { c: LandingContent }) {
  const ba = c.beforeAfter;
  if (ba.items.length === 0) return null; // hidden until photos are supplied
  return (
    <>
    <AnchorAlias id="our-work" />
    <section className={`section bg-l1${ba.colourBefore ? " ba-colour" : ""}`} id="before-after" aria-labelledby="ba-title">
      <div className="container">
        <div className="center">
          <h2 className="h-major" id="ba-title">{ba.headline}</h2>
          <p className={`sub ba-sub${ba.oneLineSub ? " one-line" : ""}`}>{ba.subheadline}</p>
        </div>
        <div className={`ba-grid${ba.items.length === 2 ? " ba-two" : ""}`}>
          {ba.items.map((it) => <Slider key={it.caption} it={it} />)}
        </div>
        <div className="center"><InlineCta c={c} /></div>
      </div>
    </section>
    </>
  );
}

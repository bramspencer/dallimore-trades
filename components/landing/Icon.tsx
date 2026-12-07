import type { IconName } from "@/content/types";

/* One icon set on a 24px grid with a 1.8px rounded stroke.
   t = tint fill (20%), tw = tint stroke halo, l = line layer (full strength). */
const ICONS: Record<IconName, { t?: string[]; tw?: string[]; l: string[] }> = {
  warning: { t: ["M10.3 4.4 2.6 17.8A2 2 0 0 0 4.3 20.8h15.4a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0Z"], l: ["M10.3 4.4 2.6 17.8A2 2 0 0 0 4.3 20.8h15.4a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0Z", "M12 9.5v4", "M12 17.2h.01"] },
  shield: { t: ["M12 3 5 6v5c0 4.5 3 8.3 7 9.8 4-1.5 7-5.3 7-9.8V6Z"], l: ["M12 3 5 6v5c0 4.5 3 8.3 7 9.8 4-1.5 7-5.3 7-9.8V6Z", "m9 12 2.2 2.2L15.5 10"] },
  receipt: { t: ["M6 3h12v18l-3-2-3 2-3-2-3 2Z"], l: ["M6 3h12v18l-3-2-3 2-3-2-3 2Z", "M9 8h6", "M9 12h6", "M9 16h3"] },
  chat: { t: ["M4 5h16v11H9.5L5 20v-4H4Z"], l: ["M4 5h16v11H9.5L5 20v-4H4Z", "M8 9.5h8", "M8 12.5h5"] },
  clock: { t: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z"], l: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z", "M12 7.5V12l3 2"] },
  design: { t: ["M15 4.5 19.5 9 9 19.5H4.5V15Z"], l: ["M15 4.5 19.5 9 9 19.5H4.5V15Z", "m12.5 7 4.5 4.5", "M4.5 15 9 19.5"] },
  phone: { t: ["M5 4h3.5l2 5-2.3 1.4a11 11 0 0 0 5.4 5.4L15 13.5l5 2V19a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z"], l: ["M5 4h3.5l2 5-2.3 1.4a11 11 0 0 0 5.4 5.4L15 13.5l5 2V19a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z"] },
  lock: { t: ["M7 11h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Z"], l: ["M7 11h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Z", "M8 11V7.5a4 4 0 0 1 8 0V11", "M12 15v2"] },
  plus: { tw: ["M12 5v14", "M5 12h14"], l: ["M12 5v14", "M5 12h14"] },
  successCheck: { t: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z"], l: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z", "m8 12.2 2.8 2.8L16.2 9.5"] },
  // Carpentry services
  door: { t: ["M7 3h10v18H7Z"], l: ["M7 21V3h10v18", "M4 21h16", "M14.2 12.5h.01", "M9.5 6h5v4h-5Z"] },
  kitchen: { t: ["M4 12.5h16V20H4Z"], l: ["M4 4h16v5H4Z", "M12 4v5", "M3 12.5h18", "M4 12.5V20h16v-7.5", "M12 12.5V20", "M9.5 15.5v1.5", "M14.5 15.5v1.5"] },
  heritage: { t: ["M4 11 12 4l8 7v9H4Z"], l: ["M3 11.8 12 4l9 7.8", "M5 10.2V20h14v-9.8", "M10 20v-4.5a2 2 0 0 1 4 0V20", "M9.5 11h5"] },
  wardrobe: { t: ["M5 3h14v16H5Z"], l: ["M5 3h14v16H5Z", "M12 3v16", "M10 10v2", "M14 10v2", "M6.5 19v2", "M17.5 19v2"] },
  fence: { t: ["M4.5 7.5 6 5.5l1.5 2V20h-3Z", "M10.5 7.5 12 5.5l1.5 2V20h-3Z", "M16.5 7.5 18 5.5l1.5 2V20h-3Z"], l: ["M4.5 20V7.5L6 5.5l1.5 2V20", "M10.5 20V7.5L12 5.5l1.5 2V20", "M16.5 20V7.5L18 5.5l1.5 2V20", "M3 10.5h18", "M3 16h18"] },
  eaves: { t: ["M5 10.5h14V20H5Z"], l: ["M2.5 11.5 12 4l9.5 7.5", "M5 10v10h14V10", "M5 13.5h14", "M5 17h14"] },
  // Plain line marks (no tint): differentiator ticks/crosses, CTA arrows
  tick: { l: ["m5 12.5 4.5 4.5L19 7"] },
  cross: { l: ["M6.5 6.5l11 11", "M17.5 6.5l-11 11"] },
  arrow: { l: ["M5 12h14", "m13 6 6 6-6 6"] },
};

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  const d = ICONS[name];
  return (
    <svg className={`ico ${className}`.trim()} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {d.t?.map((p) => <path key={`t${p}`} className="t" d={p} />)}
      {d.tw?.map((p) => <path key={`tw${p}`} className="tw" d={p} />)}
      {d.l.map((p) => <path key={`l${p}`} className="l" d={p} />)}
    </svg>
  );
}

/** Solid stars (a part-filled star reads as a lower rating). */
export function Stars({ n }: { n: number }) {
  return (
    <span className="stars" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }, (_, i) => (
        <svg key={i} className="star" viewBox="2.6 2.6 18.8 18.8" aria-hidden="true">
          <path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8Z" />
        </svg>
      ))}
    </span>
  );
}

export const initials = (name: string) =>
  name.split(",")[0].split(/[\s&]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

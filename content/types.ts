/* Shape of one landing page's content. Each location (geelong, bellarine, a suburb…) is one file
   in content/locations that exports an object of this type. Copy lives here, never in components. */

export type IconName =
  | "warning" | "shield" | "receipt" | "chat" | "clock" | "design"
  | "phone" | "lock" | "plus" | "successCheck" | "tick" | "cross" | "arrow"
  | "door" | "kitchen" | "heritage" | "wardrobe" | "fence" | "eaves";

/** Matches the Google Places API review object, so the live feed drops straight in. */
export interface Review {
  author_name: string;
  rating: number;
  text: string;
  relative_time_description: string;
  profile_photo_url: string;
}

export interface LandingContent {
  meta: { title: string; description: string };
  brand: {
    logoDark: string; logo: string; name: string; descriptor: string;
    phone: string; phoneHref: string;
    /** Availability note under the header phone. Empty = hidden. */
    phoneNote: string;
  };
  primaryCta: string;
  hero: {
    /** Optional availability pill above the eyebrow. Disappears after `until` (YYYY-MM-DD, Melbourne time). */
    notice?: { text: string; until: string };
    eyebrow: string;
    /** Use \n for a forced line break. */
    headline: string;
    subheadline: string;
    trust: { value: string; label: string }[];
  };
  form: {
    title: string; sub: string;
    placeholders: { name: string; phone: string; email: string; message: string };
    /** Label for the optional free-text box. */
    messageLabel: string;
    submit: string;
    contact: { name: string; role: string; photo: string; line: string };
    /** Google's official "G" SVG markup, rendered as-is. Empty = labelled slot. */
    googleLogo: string;
    ratingLine: string;
    privacy: { text: string; linkText: string; url: string };
    successTitle: string; successBody: string;
  };
  beforeAfter: {
    headline: string; subheadline: string;
    /** Let the subheadline run to one line on desktop instead of the 40em measure. */
    oneLineSub?: boolean;
    /** Show before photos in colour (default: greyscale). */
    colourBefore?: boolean;
    /** Desktop shows 3, mobile the first 2. Empty image = labelled placeholder. */
    items: { caption: string; before: string; after: string }[];
  };
  problem: {
    headline: string; subheadline: string;
    points: { title: string; body: string }[];
    photo: string; photoAlt: string; photoNote: string;
    /** Optional muted looping video; replaces the photo when set. */
    video?: string; videoPoster?: string;
  };
  solution: {
    headline: string; subheadline: string;
    paragraphs: string[];
    teamPhoto: string; teamPhotoAlt: string;
    /** Infinite-scroll gallery; every image is cropped to the same 3:2 frame. */
    gallery: { src: string; alt: string }[];
    reasonsTitle: string;
    /** Optional services grid under the gallery (carpentry). */
    services?: { headline: string; items: { icon?: IconName; title: string; body: string }[] };
    reasons: { icon: IconName; title: string; body: string }[];
  };
  reviews: {
    headline: string; rating: string;
    items: Review[];
  };
  /** Optional "projects we were built for" section (alternating image + card rows). */
  projects?: {
    headline: string; subheadline: string;
    items: { title: string; body: string; image: string; alt: string; href?: string; linkText?: string }[];
  };
  differentiator: {
    headline: string; photo: string;
    usTitle: string; otherTitle: string;
    us: string[]; other: string[];
  };
  ctaBlock: {
    headline: string;
    /** Renders only if filled. */
    intro: string;
    outcomes: { title: string; body: string }[];
    note: string;
  };
  faq: {
    headline: string;
    /** Blank lines (\n\n) in an answer split it into paragraphs. */
    items: { q: string; a: string }[];
  };
  final: {
    photo: string; headline: string; subheadline: string;
    /** Vertical focus of the background photo (CSS object-position y). Default "70%". */
    photoY?: string;
  };
  stickyCta: string;
}

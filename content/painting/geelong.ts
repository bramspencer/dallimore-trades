import type { LandingContent } from "../types";
import { geelong as bathrooms } from "../locations/geelong";

/* Geelong painting: /painting/geelong
   Copy is from the live go.dallimoretrades.com.au/painting page (word for word) with Bellarine/Surf Coast
   mentions narrowed to Geelong, plus written items marked NEW. Shared bits (brand, form, contact,
   Google logo, team photo) come from the bathroom page so they stay in sync.
   Photos: empty strings show labelled placeholders until the painting photos are supplied. */
export const painting: LandingContent = {
  meta: {
    title: "Painting – Dallimore Trades",
    description: "Geelong interior and exterior painting by one in-house team. Fixed price, premium paints, colour advice included. Fully licensed and insured.",
  },
  brand: bathrooms.brand,
  primaryCta: "Get a Fixed Quote",
  hero: {
    eyebrow: "Geelong interior & exterior painting", // NEW
    headline: "A display home finish,\nfixed price, the same painters\nevery visit.", // NEW (was "Geelong's most trusted interior & exterior painters.")
    subheadline: "Interior and exterior painting by one in-house team, with premium paints and colour advice included. 100+ Geelong homes painted, fully licensed and insured.",
    trust: [
      { value: "100+", label: "houses painted" },
      { value: "20+", label: "years experience" },
      { value: "One fixed price", label: "quote" },
      { value: "Licensed", label: "& insured" },
    ],
  },
  form: {
    ...bathrooms.form,
    title: "Get your free quote with John today.",
    sub: "Zero obligation. Two hour response time.",
    submit: "Get a Fixed Quote",
    placeholders: { ...bathrooms.form.placeholders, message: "Interior or exterior, how many rooms, and when you’re hoping to start" },
  },
  beforeAfter: {
    headline: "See the transformations",
    subheadline: "Planned and painted by one team, from colour consultation through to the final coat.",
    oneLineSub: true,
    colourBefore: true,
    items: [
      { caption: "Highton", before: "/images/paintHightonBefore.webp", after: "/images/paintHightonAfter.webp" },
      { caption: "Ocean Grove", before: "/images/paintOGBefore.webp", after: "/images/paintOGAfter.webp" },
    ],
  },
  problem: {
    headline: "A fresh coat of paint should be something you're proud of, not something you quietly regret.",
    subheadline: "Let this not be your experience – that's where we come in.",
    points: [
      {
        title: "The quote that grows once the job starts",
        body: "You agree on a price, then the extras start. Prep nobody mentioned, a second coat that wasn’t included, a ceiling that costs more than expected. By the end, the number you budgeted for is long gone.",
      },
      {
        title: "Paint that’s peeling within a year",
        body: "Most bad paint jobs come down to rushed prep and cheap paint. It looks fine the day they leave, then the cracking, flaking and patchy coverage start showing through, and you’re paying to have it done again.",
      },
      {
        title: "A different crew every day, and no one to call",
        body: "One day it’s the person who quoted, the next it’s subcontractors you’ve never met. Start times slip, calls go unanswered, and you’re left chasing someone just to find out when they’ll be back.",
      },
    ],
    photo: "",
    video: "/video/painting-problem.mp4",
    videoPoster: "/images/painting-problem-poster.webp",
    photoAlt: "Dallimore painter rolling an interior wall",
    photoNote: "Photo: freshly painted Dallimore home",
  },
  solution: {
    headline: "A finish worth showing off, long after the paint has dried.",
    subheadline: "Dallimore Trades is Geelong’s dedicated interior and exterior painting specialists.",
    paragraphs: [
      "A display home finish doesn’t happen by accident. It comes from proper preparation, the right materials, and a team that takes the time to do it properly rather than just get it done.",
      "At Dallimore Trades, that’s the standard we hold on every job, interior or exterior, contemporary or heritage.",
    ],
    teamPhoto: bathrooms.solution.teamPhoto,
    teamPhotoAlt: bathrooms.solution.teamPhotoAlt,
    gallery: [
      { src: "/images/pg1.webp", alt: "Freshly painted living room with heritage leadlight windows" },
      { src: "/images/pg2.webp", alt: "Dallimore painter cutting in around a sliding door" },
      { src: "/images/pg3.webp", alt: "Dallimore painters on a weatherboard home and picket fence" },
      { src: "/images/pg4.webp", alt: "Painter working along the side of a weatherboard home" },
      { src: "/images/pg5.webp", alt: "Exterior repaint of a Geelong weatherboard home in progress" },
      { src: "/images/pg6.webp", alt: "Dallimore painters rolling weatherboards before installation" },
      { src: "/images/pg7.webp", alt: "Painted hallway with white panelling and soft grey walls" },
      { src: "/images/pg8.webp", alt: "Exterior repaint of a period home in grey and white" },
    ],
    reasonsTitle: "Why people are choosing Dallimore Trades",
    // NEW: written from the live page's comparison list and FAQs
    reasons: [
      { icon: "receipt", title: "A fixed price in writing", body: "Every cost is locked in before we start, so you know exactly what you'll pay." },
      { icon: "chat", title: "The same painters every visit", body: "Experienced painters and decorators you'll get to know, not a rotating crew." },
      { icon: "design", title: "Colour help before we start", body: "We help you choose colours and finishes, so there are no surprises on the wall." },
      { icon: "shield", title: "Licensed & fully insured", body: "Fully insured for your complete peace of mind." },
      { icon: "clock", title: "Clear timeframes and updates", body: "A realistic timeframe upfront, and updates throughout so you can plan around it." },
    ],
  },
  reviews: {
    ...bathrooms.reviews,
    items: [
      { author_name: "Campbell, Leopold", rating: 5, text: "Great local business! John was easy to deal with when getting quotes, and the team did a fantastic job with the work. The quality was great, they consulted us where needed and you can tell they care about their work. Would recommend them to anyone and will continue to use their services for other jobs at our property.", relative_time_description: "", profile_photo_url: "" },
      { author_name: "Sarah, Newtown", rating: 5, text: "We had the interior of our home repainted after a renovation and couldn’t be happier with the result. The team was punctual, clean and communicated really well throughout. The finish is excellent — you can tell they take pride in the work. We’ve already recommended Dallimore to our neighbours.", relative_time_description: "", profile_photo_url: "" },
      { author_name: "Michael, Ocean Grove", rating: 5, text: "After getting a few quotes, Dallimore stood out for being straightforward and transparent from the start. The job was completed on time and the quality speaks for itself. Our weatherboard home hasn’t looked this good in years. Very happy with the whole experience.", relative_time_description: "", profile_photo_url: "" },
      { author_name: "James, Torquay", rating: 5, text: "We used Dallimore Trades to repaint the exterior of our home and the difference is incredible. Professional from start to finish — they protected the garden, cleaned up every day and the end result was better than we expected. Would use them again without hesitation.", relative_time_description: "", profile_photo_url: "" },
      { author_name: "Lisa, Highton", rating: 5, text: "Really impressed with the attention to detail. The team took the time to prep the surfaces properly before painting, which made a noticeable difference to the finish. Honest pricing, no surprises and the job was done exactly when they said it would be. Highly recommend.", relative_time_description: "", profile_photo_url: "" },
    ],
  },
  differentiator: {
    headline: "Why Geelong homeowners choose one team over many",
    photo: "/images/paintDiff.webp",
    usTitle: "Dallimore Trades",
    otherTitle: "Other Painting Companies",
    us: [
      "Experienced painters and decorators, the same ones on every visit",
      "Honest, realistic fixed pricing with no hidden surprises",
      "A locally based team, right here in Geelong",
      "A close-knit in-house team who treat your home like their own",
      "Clear updates throughout, so you always know what’s happening and when",
    ],
    other: [
      "A middleman company farming the work to different subcontractors",
      "Quotes that sound fine on the phone, but climbs when work is “uncovered”",
      "A centralised company that’s either franchised or “appears” local",
      "Rotating crews and apprentices you’ve never met before, hoping they follow the brief right",
      "Radio silence once the job begins, leaving you to chase for updates, and a clear ETA",
    ],
  },
  // NEW: same "what you get" format as the bathroom page (the live page uses Getting started steps)
  ctaBlock: {
    headline: "What you get in your free quote",
    intro: "",
    outcomes: [
      { title: "An on-site visit with John", body: "We look over the surfaces, talk through the scope and answer any questions you have." },
      { title: "Colour and finish guidance", body: "Help choosing colours, finishes and paints, so there are no surprises once it’s on the wall." },
      { title: "A clear, fixed written quote", body: "Every cost spelled out in writing, with a realistic timeframe, so you can decide with confidence." },
    ],
    note: "Zero obligation. Two hour response time.",
  },
  faq: {
    headline: "Frequently asked questions",
    items: [
      { q: "Do you help with colour selection?", a: "Yes, we work with you on colour and finish selection before anything starts, so there are no surprises once it's on the wall." },
      { q: "Do you handle repairs before painting?", a: "Yes, minor surface preparation including filling, sanding and priming is included as part of the job. For more significant repairs, we can coordinate with our plastering team." },
      { q: "Do you paint heritage or period homes?", a: "Yes, we have experience working on older homes and take a considered approach to colour selection and application that respects the character of the property." },
      { q: "Do you provide a fixed quote, or is it an estimate?", a: "A fixed quote, agreed before any work begins. If something changes once we're into the job, we'll talk it through with you first, not add it to the bill after." },
      { q: "What paint brands do you use?", a: "We use premium paints on every job and will talk through the options with you as part of the quoting process." },
      { q: "How long will the job take?", a: "This depends on the scope, but we'll always give you a realistic timeframe upfront and keep you updated throughout so you can plan around it." },
      { q: "Will I need to vacate during painting?", a: "Not usually, though we'll talk through what works best for your situation before the job starts." },
      { q: "Do you paint multi-storey homes?", a: "Yes, we're equipped for both single and multi-storey residential properties." },
      { q: "Are you insured?", a: "Yes, fully insured for your complete peace of mind." },
      { q: "Can I get a quote without you coming to the property first?", a: "For most jobs we'll need to see the space in person to give you an accurate, fixed quote. For smaller jobs we may be able to quote over the phone or via photos." },
      { q: "What happens after I make an enquiry?", a: "We'll get in touch to understand the scope, then arrange a time to assess the job and provide a fixed quote, no pressure, no obligation." },
      { q: "What makes Dallimore different from other painters?", a: "A considered approach, premium paints, and a team that treats your home with the same care they'd give their own, with a finish that's built to last, not just to impress on the day." },
    ],
  },
  final: {
    photo: "/images/paintFinal.webp",
    headline: "Speak with the painters Geelong trusts.",
    subheadline: "Make an enquiry today and get all your questions and hesitations answered, without the pressure.",
  },
  stickyCta: "Get a Fixed Quote",
};

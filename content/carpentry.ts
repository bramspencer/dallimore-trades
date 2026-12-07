import type { LandingContent } from "./types";
import { geelong as bathrooms } from "./locations/geelong";
import { painting } from "./painting/geelong";

/* Carpentry hub: /carpentry (whole service area; no location pages yet).
   Copy is from the live go.dallimoretrades.com.au/carpentry page, plus items marked NEW.
   Photos: none supplied yet. Before/afters and the gallery stay hidden until they are;
   the problem photo shows a labelled placeholder. */
export const carpentry: LandingContent = {
  meta: {
    title: "Carpentry – Dallimore Trades",
    description:
      "Custom carpentry across Geelong, the Bellarine and the Surf Coast: decks, doors, kitchens, wardrobes and heritage work. One in-house team, one fixed price.",
  },
  brand: bathrooms.brand,
  primaryCta: "Get a Fixed Quote",
  hero: {
    eyebrow: "Geelong, Bellarine & Surf Coast carpentry", // NEW
    headline: "Carpentry that’s built to last,\nfixed price, the same carpenters\nevery visit.", // NEW (was "Geelong’s most trusted carpentry team.")
    subheadline:
      "Custom carpentry by one in-house team, from decks and doors to kitchens and full renovations. Larger jobs reviewed with you before sign-off, fully licensed and insured.", // NEW
    trust: [
      { value: "20+", label: "years experience" },
      { value: "One fixed price", label: "quote" },
      { value: "Licensed", label: "& insured" },
      { value: "Heritage", label: "& period specialists" },
    ],
  },
  form: {
    ...painting.form,
    placeholders: { ...bathrooms.form.placeholders, message: "What you need built or fixed, rough sizes, and when you’re hoping to start" },
  },
  beforeAfter: {
    headline: "See the transformations",
    subheadline: "Measured, built and finished by one team, from the first visit through to the final walk-through.",
    oneLineSub: true,
    colourBefore: true,
    items: [], // TODO: carpentry before/afters (section hidden until supplied)
  },
  problem: {
    headline: "Most carpentry problems aren’t obvious until the carpenter’s already gone.",
    subheadline: "You shouldn’t have to become an expert in joinery just to know if the job was actually done properly. That’s where we come in.",
    // Titles NEW; bodies drawn from the live page's problem copy and comparison list.
    points: [
      {
        title: "The quote that climbs once work is uncovered",
        body: "It sounds fine on the phone, then the old boards come up or the wall gets opened, and the extras start. By the end, the price you agreed to is a distant memory.",
      },
      {
        title: "The flaw that shows up weeks later",
        body: "It’s rarely obvious on the day. It’s the door that doesn’t quite sit flush, or the board that’s started to cup within the year, the kind of thing that wasn’t there in the display sample but somehow is here.",
      },
      {
        title: "The awkward call after you’ve signed off",
        body: "You told them it looked great. Then weeks later you notice the gap, the rattle, the join that’s not quite right. The carpenter’s already moved on to the next job, and you’re left second-guessing whether it’s worth chasing up.",
      },
    ],
    photo: "/images/carpProblem.webp",
    photoAlt: "Dallimore carpenter framing a new doorway",
    photoNote: "Photo: Dallimore carpenter at work",
  },
  solution: {
    headline: "Get carpentry work you don’t have to think twice about.",
    subheadline: "Dallimore Trades is the trusted carpentry team across Geelong, the Bellarine and the Surf Coast.",
    paragraphs: [
      "At Dallimore Trades, we cover everything from decking and custom kitchens through to full renovations, with the same level of precision and care on every job. And for larger projects, we go a step further than most, walking through the finished work with you before we call it signed off, so you’re never the one left checking it yourself after we’ve gone.",
      "As a one-stop trades services business, hundreds of homeowners across Geelong, the Bellarine and Surf Coast have trusted us not only with their carpentry, but with their whole home, from electrical, plastering, plumbing and more.",
      "For over 20 years, that’s meant showing up when we say we will, quoting clearly from the start, and sending the same trusted carpenters every time.",
    ],
    teamPhoto: bathrooms.solution.teamPhoto,
    teamPhotoAlt: bathrooms.solution.teamPhotoAlt,
    gallery: [
      { src: "/images/cg1.webp", alt: "Weatherboard home exterior works in progress" },
      { src: "/images/cg2.webp", alt: "John Dallimore beside the Dallimore Trades ute" },
      { src: "/images/cg3.webp", alt: "Dallimore carpenter framing a new doorway" },
      { src: "/images/cg4.webp", alt: "New hardwood verandah decking on a Victorian home" },
      { src: "/images/cg5.webp", alt: "Carpenter fitting a gable window surround" },
      { src: "/images/cg6.webp", alt: "Carpenter installing a sash window" },
      { src: "/images/cg7.webp", alt: "Dallimore carpenter measuring up new eaves" },
    ],
    reasonsTitle: "Why people are choosing Dallimore Trades",
    // NEW: written from the live page's comparison list and FAQs
    reasons: [
      { icon: "receipt", title: "A fixed price in writing", body: "Every cost is locked in before we start, so you know exactly what you'll pay." },
      { icon: "chat", title: "The same carpenters every visit", body: "Experienced carpenters you'll get to know, not a rotating crew." },
      { icon: "design", title: "Custom, made to measure", body: "Built for your space, whether it's a kitchen, a wardrobe or a deck." },
      { icon: "successCheck", title: "A walk-through before sign-off", body: "On larger jobs we review the finished work with you, so nothing's left for you to find later." },
      { icon: "shield", title: "Licensed & fully insured", body: "Fully insured for your complete peace of mind." },
    ],
    services: {
      headline: "Carpentry services",
      items: [
        { title: "Doors, Decking & Windows", body: "Custom-built decks, timber doors and windows designed to suit your home inside and out." },
        { title: "Kitchens & Laundries", body: "Bespoke kitchen and laundry carpentry built to fit your space and the way you actually use it." },
        { title: "Heritage Restorations", body: "Sensitive carpentry work on period homes, matching original profiles, materials and details." },
        { title: "Walls & Wardrobes", body: "Custom-built walls and wardrobes designed around how you actually live." },
        { title: "Fences and Gates", body: "Durable, well-built fencing and gates for privacy, security and street appeal." },
        { title: "Cladding, Fascia & Eaves", body: "Properly fitted cladding, fascias and eaves that protect your home's exterior and finish it right." },
      ],
    },
  },
  reviews: {
    ...bathrooms.reviews,
    // Jerome's is the carpentry review from the live page; the others are general Dallimore reviews.
    items: [
      { author_name: "Jerome, Point Lonsdale", rating: 5, text: "I can’t express enough how lucky we feel to have come across John and his crew. We had them remove a couple of sliding doors and install a new wall and a new swing door in place. We also sought John’s advice for a shelving and it was amazing. Very very competitive rate compared to other quotes we received and the quality of work is fantastic. We’ve got more work lined up for John and his crew and plan to use them for a bathroom Reno. I don’t normally leave reviews but these guys deserve a lot of credit for their work.", relative_time_description: "", profile_photo_url: "" },
      ...painting.reviews.items.filter((r) => r.author_name.startsWith("Campbell")),
      ...bathrooms.reviews.items.filter((r) => /^(Karen|James & Claire)/.test(r.author_name)),
    ],
  },
  // From the "projects we were built for" section on dallimoretrades.com.au.
  // TODO: images are cropped from a screenshot; swap for the originals when supplied.
  projects: {
    headline: "The projects we were built for.",
    subheadline: "The ones that need every trade working together, and someone making sure they do.",
    items: [
      {
        title: "Bathroom Renovations",
        body: "The bathroom on your vision board deserves more than a patchwork of separate tradies. We are every trade and designer together under one roof, so the result matches the vision.",
        image: "/images/projBathroom.webp",
        alt: "Renovated bathroom with a timber floating vanity",
        href: "/bathroom-renovations",
        linkText: "View Specialty",
      },
      {
        title: "Custom Wardrobes",
        body: "The wardrobe you’ve been putting off deserves more than a flat-pack compromise. We design and build it to measure, so the finished result actually fits the space and the way you live.",
        image: "/images/projWardrobe.webp",
        alt: "Custom timber walk-in wardrobe",
        href: "https://dallimoretrades.com.au/custom-wardrobes",
        linkText: "View Specialty",
      },
      {
        title: "Renovations",
        body: "A home renovation deserves more than a revolving door of separate tradies. Our in-house team manages every trade and every detail, so the result matches what you planned from the start.",
        image: "/images/projReno.webp",
        alt: "Renovated entry with a timber-lined ceiling",
        href: "https://dallimoretrades.com.au/renovations",
        linkText: "View Specialty",
      },
    ],
  },
  differentiator: {
    headline: "Why Geelong, Bellarine and Surf Coast homeowners choose one team over many",
    photo: "/images/carpDiff.webp",
    usTitle: "Dallimore Trades",
    otherTitle: "Other Carpentry Companies",
    us: [
      "Experienced carpenters, the same ones on every visit",
      "Honest, realistic fixed pricing with no hidden surprises",
      "A locally based team serving Geelong, the Bellarine and the Surf Coast only",
      "A close-knit in-house team who treat your home like their own",
      "Clear updates throughout, so you always know what’s happening and when",
    ],
    other: [
      "A middleman company farming the work to different subcontractors",
      "Quotes that sound fine on the phone, but climb when work is “uncovered”",
      "A centralised company that’s either franchised or “appears” local",
      "Rotating crews and apprentices you’ve never met before, hoping they follow the brief right",
      "Radio silence once the job begins, leaving you to chase for updates and a straight answer",
    ],
  },
  // NEW: same "what you get" format as the other pages (the live page uses Getting started steps)
  ctaBlock: {
    headline: "What you get in your free quote",
    intro: "",
    outcomes: [
      { title: "An on-site visit with John", body: "We look over the job, talk through what you have in mind and answer any questions you have." },
      { title: "Ideas on what’s possible", body: "Honest advice on materials, design and options, with no jargon." },
      { title: "A clear, fixed written quote", body: "Every cost spelled out in writing, with a realistic timeframe, so you can decide with confidence." },
    ],
    note: "Zero obligation. Two hour response time.",
  },
  faq: {
    headline: "Frequently asked questions",
    items: [
      { q: "Do you provide a fixed quote, or is it an estimate?", a: "A fixed quote, agreed before any work begins. If something changes once we're into the job, we'll talk it through with you first, not add it to the bill after." },
      { q: "Do you check the work with me before calling the job finished?", a: "Yes, for larger projects especially, we conduct a thorough review with you before signing off, so anything that's not quite right gets caught and fixed there and then." },
      { q: "Do you handle full renovations, or just specific carpentry jobs?", a: "Both. Whether it's a single job like a custom door or a full renovation, we'll scope it properly and quote clearly from the start." },
      { q: "Can I get a quote without you coming to the property first?", a: "For some jobs, yes, over the phone or via photos. For anything more involved, we'll need to see it in person to give you an accurate, fixed quote." },
      { q: "How long will the job take?", a: "This depends on the scope, but we'll always give you a realistic timeframe as part of your quote." },
      { q: "Will I need to be home during the job?", a: "For most work, yes, at least for the initial visit and final handover. We'll let you know exactly what's needed when we confirm your booking." },
      { q: "Are you licensed and insured?", a: "Yes, fully licensed and insured for your complete peace of mind." },
      { q: "Do you build custom pieces, or only install pre-made products?", a: "We build custom, made to measure for your space, whether it's a kitchen, a wardrobe, or a deck." },
      { q: "What happens after I make an enquiry?", a: "We'll get in touch to understand the scope, then arrange a time to assess the job and provide a fixed quote, no pressure, no obligation." },
      { q: "What makes Dallimore different from other carpenters?", a: "A proper review before the job's signed off, honest pricing, and a team that's accountable for the work after they've packed up, not just on the day." },
      { q: "What suburbs do you service?", a: "We service Geelong, the Bellarine Peninsula and the Surf Coast." },
    ],
  },
  final: {
    photo: "/images/carpFinal.webp",
    photoY: "27%", // keep the carpenter in frame (portrait photo)
    headline: "Speak with the carpenters Geelong, the Bellarine and Surf Coast trust.",
    subheadline: "Make an enquiry today and get all your questions and hesitations answered, without the pressure.",
  },
  stickyCta: "Get a Fixed Quote",
};

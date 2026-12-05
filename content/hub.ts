import type { LandingContent } from "./types";

/* Generic bathroom renovations hub: /bathroom-renovations
   Same page as Geelong, written for the whole service area (Geelong, Bellarine and the Surf Coast).
   Used for broad and "near me" campaigns. Edit text here; every section renders from this object. */
export const hub: LandingContent = {
  "meta": {
    "title": "Bathroom Renovations – Dallimore Trades",
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim."
  },
  "brand": {
    "logoDark": "/logos/DallimoreTrades_Logo_LandscapeDark.svg",
    "logo": "/logos/DallimoreTrades_Logo_LandscapeLight.svg",
    "name": "Dallimore Trades",
    "descriptor": "Bathroom Renovations",
    "phone": "0410 021 810",
    "phoneHref": "tel:+61410021810",
    "phoneNote": "Two hour response"
  },
  "primaryCta": "Book a Free Consultation",
  "hero": {
    "eyebrow": "Geelong, Bellarine & Surf Coast bathroom renovations",
    "headline": "Your dream bathroom,\nfixed price, one team from\nstart to finish.",
    "subheadline": "We design and build your new bathroom with one in-house team, in 4–6 weeks. 130+ bathrooms completed across Geelong, Bellarine and the Surf Coast, each backed by a 7-year workmanship guarantee.",
    "trust": [
      {
        "value": "130+",
        "label": "bathrooms completed"
      },
      {
        "value": "20+",
        "label": "years experience"
      },
      {
        "value": "One fixed price",
        "label": "quote"
      },
      {
        "value": "7 year",
        "label": "workmanship guarantee"
      }
    ]
  },
  "form": {
    "title": "Book your free consultation with John today.",
    "sub": "Zero obligation. Two hour response time.",
    "placeholders": {
      "name": "Jane Smith",
      "phone": "0400 000 000",
      "email": "you@email.com"
    },
    "submit": "Book a Free Consultation",
    "contact": {
      "name": "John Dallimore",
      "role": "Founder & Director",
      "photo": "/images/john.webp",
      "line": "will contact you within two hours."
    },
    "googleLogo": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\" style=\"width: 18px; height: 18px; flex-shrink: 0;\">\n    <path fill=\"#EA4335\" d=\"M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z\"></path>\n    <path fill=\"#4285F4\" d=\"M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z\"></path>\n    <path fill=\"#FBBC05\" d=\"M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z\"></path>\n    <path fill=\"#34A853\" d=\"M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z\"></path>\n    <path fill=\"none\" d=\"M0 0h48v48H0z\"></path>\n  </svg>",
    "ratingLine": "stars on Google",
    "privacy": {
      "text": "Your details are kept confidential.",
      "linkText": "Privacy Policy",
      "url": "#"
    },
    "successTitle": "Lorem ipsum dolor sit amet",
    "successBody": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore."
  },
  "beforeAfter": {
    "headline": "Before & afters",
    "subheadline": "See the transformation of the exact same bathroom, from the first design consultation through to the final tile.",
    "items": [
      {
        "caption": "Ocean Grove",
        "before": "/images/baHTBefore.webp",
        "after": "/images/baHTAfter.webp"
      },
      {
        "caption": "Torquay",
        "before": "/images/baTQBefore.webp",
        "after": "/images/baTQAfter.webp"
      },
      {
        "caption": "Highton",
        "before": "/images/baOGBefore.webp",
        "after": "/images/baOGAfter.webp"
      }
    ]
  },
  "problem": {
    "headline": "There's a reason most people dread their bathroom renovation before it even starts.",
    "subheadline": "And, it's the reason we have our own in-house bathroom renovations team: a designer and every trade.",
    "points": [
      {
        "title": "The bathroom that doesn't match the vision",
        "body": "Three tradies who've never spoken to each other don't produce a result that feels considered. The finish is fine. It's just not what you had in mind."
      },
      {
        "title": "The quote that changes once you're committed",
        "body": "It sounded reasonable until the job started. Then something's 'unexpected,' the number shifts, and you have no choice but to keep going — the bathroom's already apart."
      },
      {
        "title": "The tradies who don't show up",
        "body": "You've waited weeks for a start date, cleared the space and prepared the house. The morning comes and nobody shows. It shouldn't be this hard just to get someone through the door."
      }
    ],
    "photo": "/images/problem.webp",
    "photoAlt": "Finished Dallimore bathroom with timber vanity, brushed-brass tapware and a walk-in shower",
    "photoNote": "Photo: finished Dallimore bathroom from the project gallery"
  },
  "solution": {
    "headline": "A renovation that doesn't become your second job.",
    "subheadline": "Dallimore Trades is a dedicated bathroom renovation team across Geelong, Bellarine and the Surf Coast.",
    "paragraphs": [
      "Every trade in-house, one point of contact, and a fixed price agreed before anything starts.",
      "Unlike most trades businesses, we've built our entire process around the bathroom renovation experience. That means Jacinta, our in-house interior designer, involved from day one — resolving layouts, guiding fixtures and finishes, and making sure every detail works together before a single tile goes in. And every trade that follows — carpentry, plumbing, electrical, plastering, painting and tiling — handled by the same in-house team, start to finish.",
      "For over 20 years, more than 130 homeowners across Geelong, Bellarine and the Surf Coast have trusted us with their bathrooms. Not because we promised the world, but because we showed up, quoted honestly and made sure nobody ever had to chase us for an update.",
      "One fixed price. One point of contact. One team in your home from start to finish."
    ],
    "teamPhoto": "/images/team.webp",
    "teamPhotoAlt": "The Dallimore Trades team: John, Jacinta and the in-house trades",
    "gallery": [
      {
        "src": "/images/g1.webp",
        "alt": "Walk-in shower with travertine walls, bronze tapware and backlit round mirror"
      },
      {
        "src": "/images/g2.webp",
        "alt": "Bathroom with freestanding bath, grey stone tiles and timber vanity"
      },
      {
        "src": "/images/g3.webp",
        "alt": "Terrazzo bathroom with brushed-brass shower, arched mirror and black vanity"
      },
      {
        "src": "/images/g4.webp",
        "alt": "Light-filled bathroom with timber vanity, walk-in shower and freestanding bath"
      },
      {
        "src": "/images/g5.webp",
        "alt": "Bathroom with fluted white vanity, curved backlit mirror and walk-in shower"
      },
      {
        "src": "/images/g6.webp",
        "alt": "Double vanity with arched backlit mirrors and vessel basins"
      }
    ],
    "reasonsTitle": "Why people are choosing Dallimore Trades",
    "reasons": [
      {
        "icon": "receipt",
        "title": "A fixed price in writing",
        "body": "Every cost is locked in before we start, so you know exactly what you'll pay."
      },
      {
        "icon": "design",
        "title": "In-house designer from day one",
        "body": "Jacinta plans your layout and finishes, with drawings and 3D renders."
      },
      {
        "icon": "chat",
        "title": "One team, one point of contact",
        "body": "John and our own trades, start to finish. No subbies to chase."
      },
      {
        "icon": "clock",
        "title": "Finished in 4–6 weeks",
        "body": "A clear start date in your quote, and no drawn-out job."
      },
      {
        "icon": "shield",
        "title": "7-year workmanship warranty",
        "body": "Every bathroom we build is backed by seven years of workmanship cover, for complete peace of mind."
      }
    ]
  },
  "reviews": {
    "headline": "Don't take our word for it",
    "rating": "5.0",
    "count": "[120+]",
    "label": "Sample reviews. Live Google Business Profile reviews connect here.",
    "items": [
      {
        "author_name": "Sarah, Newtown",
        "rating": 5,
        "text": "We had an idea of what we wanted but no idea how to pull it all together.",
        "relative_time_description": "[x weeks ago]",
        "profile_photo_url": ""
      },
      {
        "author_name": "Liz, Belmont",
        "rating": 5,
        "text": "We’d been putting this renovation off for years because we didn’t want the stress.",
        "relative_time_description": "[x weeks ago]",
        "profile_photo_url": ""
      },
      {
        "author_name": "James & Claire, Ocean Grove",
        "rating": 5,
        "text": "What stood out was how little we had to think about it once it started.",
        "relative_time_description": "[x weeks ago]",
        "profile_photo_url": ""
      },
      {
        "author_name": "Michael, Highton",
        "rating": 5,
        "text": "We’d heard the horror stories about bathroom renovations going wrong.",
        "relative_time_description": "[x weeks ago]",
        "profile_photo_url": ""
      },
      {
        "author_name": "Karen, Newtown",
        "rating": 5,
        "text": "John came out personally for the quote, which set the tone for the whole job.",
        "relative_time_description": "[x weeks ago]",
        "profile_photo_url": ""
      },
      {
        "author_name": "Reviewer Name",
        "rating": 5,
        "text": "Sample review: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        "relative_time_description": "[x weeks ago]",
        "profile_photo_url": ""
      },
      {
        "author_name": "Reviewer Name",
        "rating": 5,
        "text": "Sample review: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam.",
        "relative_time_description": "[x weeks ago]",
        "profile_photo_url": ""
      },
      {
        "author_name": "Reviewer Name",
        "rating": 5,
        "text": "Sample review: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
        "relative_time_description": "[x weeks ago]",
        "profile_photo_url": ""
      },
      {
        "author_name": "Reviewer Name",
        "rating": 5,
        "text": "Sample review: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor.",
        "relative_time_description": "[x weeks ago]",
        "profile_photo_url": ""
      }
    ]
  },
  "differentiator": {
    "headline": "Why Geelong, Bellarine and Surf Coast homeowners choose one team over many",
    "photo": "/images/diff.webp",
    "usTitle": "Dallimore Trades",
    "otherTitle": "Other Bathroom Renovators",
    "us": [
      "A dedicated bathroom renovation team — designer, project manager and every trade under one roof",
      "Realistic costings upfront that respects your renovation budget",
      "An in-house designer that ensures every detail, layout and fixture works together and emulates your vision",
      "A close-knit in-house team who treat your home like their own",
      "Clear updates throughout, so you always know what's happening and when"
    ],
    "other": [
      "A project manager with different subcontractors for each stage",
      "Unreliable initial quotes due to the need to engage various subcontractors",
      "Tradies that get the finer details wrong, often too late when once already installed",
      "Rotating crews and apprentices you've never met before, hoping they follow the brief right",
      "Radio silence once the job begins, leaving you to chase for updates, and a clear ETA"
    ]
  },
  "ctaBlock": {
    "headline": "What you get in your free consultation",
    "intro": "",
    "outcomes": [
      {
        "title": "An on-site visit with John",
        "body": "We measure up, check your existing plumbing and layout, and talk through your wish list and budget."
      },
      {
        "title": "Design ideas and guidance",
        "body": "Layout options, fixture and finish advice, and inspiration to help shape your new bathroom."
      },
      {
        "title": "A clear, fixed written quote",
        "body": "Every cost spelled out in writing, with a start date, so you can decide with confidence."
      }
    ],
    "note": "Zero obligation. Two hour response time."
  },
  "faq": {
    "headline": "Frequently asked questions",
    "items": [
      {
        "q": "How much does a bathroom renovation cost?",
        "a": "It depends on the scope, layout changes, and fixtures involved. We’ll always give you a clear, fixed quote upfront before any work begins, with no vague ranges and no surprises later."
      },
      {
        "q": "How long does a bathroom renovation take?",
        "a": "While every bathroom is different, standard renovations take 4-6 weeks from start to finish. We’ll give you a realistic timeframe as part of your quote, based on your specific job, not a generic guess."
      },
      {
        "q": "Do you handle the plumbing and electrical work as well?",
        "a": "Absolutely! Because we are a ‘one-stop-shop’, all carpentry, plumbing, electrical, plastering, painting and tiling are all handled by our in-house team, so you’re not left coordinating separate tradies."
      },
      {
        "q": "Will I need to be home during the renovation?",
        "a": "Not at all! In fact, many people opt to live somewhere else during the renovation. Because the scope of work is well planned, there’s no reason for you to be home, and we look after the heavy lifting. Regardless, we’ll talk through what works best for your situation before the process begins."
      },
      {
        "q": "Do I need a building permit for a bathroom renovation?",
        "a": "It depends on the scope of work. We’ll let you know during your quote if a permit is required and help guide you through that process if there’s a need to do so."
      },
      {
        "q": "Can you work with my existing layout, or does it need to change?",
        "a": "Honestly, the possibilities are endless! We can absolutely work with your existing layout if it’s functioning well for your needs. However, one of our key strengths is helping people rethink and improve the way a space works.\n\nWe take the time to understand how you and your family use the space, then explore opportunities to improve functionality, storage, flow, comfort, and overall liveability — while balancing these practical considerations with your aesthetic preferences and budget.\n\nSometimes the best solution is simply refreshing what already exists. Other times, a few layout changes can completely transform how the space feels and functions. We’ll guide you through the options and help you find the right balance for your home."
      },
      {
        "q": "Do you provide a fixed quote, or is it an estimate?",
        "a": "Yes! We provide a fixed quote based on the agreed scope of work. On the rare occasion something changes along the way, we’ll discuss it with you before any extra cost is incurred, not after."
      },
      {
        "q": "What happens if something unexpected comes up during the renovation?",
        "a": "We believe communication is key. If we uncover something unexpected during construction, we’ll discuss it with you straight away. Any impact on cost, scope, or timeline is explained clearly and agreed upon before any additional work proceeds—not added to the bill afterwards.\n\nIn many cases, we’re able to identify potential unknowns during the quoting and design process. When we see areas that may present hidden issues, we’ll discuss them with you upfront and note them in the quote so everyone is aware of what to watch for. As a result, surprises are rare.\n\nOur goal is to keep you informed, involved, and confident throughout the entire renovation process."
      },
      {
        "q": "Do you supply the fixtures and materials, or do I need to choose and buy them myself?",
        "a": "This is one of the areas where we really shine. Choosing fixtures, fittings, tiles, and finishes can be one of the most exciting parts of a bathroom renovation—but it can also be one of the most overwhelming. We’re here to guide you through the process and help ensure everything works together beautifully, both aesthetically and practically.\n\nBecause fixtures can significantly affect the overall cost of a bathroom, the final selections are always yours to make. Our role is to help you understand your options, avoid costly mistakes, and make informed decisions that suit your style and budget.\n\nOnce your quote has been approved, we’ll sit down with you and work through the various fixture and finish options. We’ll provide guidance, recommendations, and a detailed selections list outlining where to shop and what products to look for.\n\nSome clients love researching and choosing everything themselves, while others prefer a little more support. Either way, we’re happy to help as much or as little as you need. In fact, don’t be surprised if you find yourself standing in the middle of a tile shop giving us a call—we’re always happy to help you make a decision on the spot."
      },
      {
        "q": "Will I get one point of contact throughout the job?",
        "a": "Yes. Unlike juggling separate tradespeople, you’ll have one team in your court. John will be your single point of contact, from your first enquiry through to the final handover. And because we’re a team under one roof, you’ll also get to work with some others, including our incredible interior designer, Jacinta."
      },
      {
        "q": "How soon can you start after I get a quote?",
        "a": "This depends on our current schedule, but we’ll always give you a clear, honest start date as part of your quote, not a vague “we’ll be in touch.”"
      },
      {
        "q": "Do you help with the design, or do I need to have a plan already?",
        "a": "No plan is required—that’s exactly what we’re here for. One of the biggest advantages of working with Dallimore Trades is that we guide you through both the design and construction process from start to finish.\n\nWith John leading the project and bringing years of experience in bathroom layouts, renovations, and structural design, alongside Jacinta, our in-house interior designer, you’ll have a team dedicated to creating a bathroom that looks great and functions beautifully.\n\nTogether, we’ll develop a clear concept that includes detailed drawings, layouts, fixtures, finishes, and realistic 3D renderings, so you can confidently see exactly what you’re getting before construction begins. This process allows us to refine ideas, explore options, and make important decisions early, giving you confidence that the finished bathroom will meet your expectations—not just in appearance, but in how it works for your everyday life."
      },
      {
        "q": "What suburbs do you service?",
        "a": "All of Greater Geelong, the Surfcoast and the Bellarine Peninsula."
      },
      {
        "q": "What makes Dallimore Trades different from other bathroom renovators?",
        "a": "We focus on delivering the kind of renovation experience every homeowner hopes for. One trusted team managing every trade, clear and responsive communication, reliable scheduling, and fixed-price quotes that provide certainty from the outset. It’s a straightforward approach that removes stress and helps ensure your project runs smoothly from concept to completion."
      }
    ]
  },
  "final": {
    "photo": "/images/final.webp",
    "headline": "Let’s get you the bathroom on your vision board, without the renovation everyone warns you about.",
    "subheadline": "Get a free quote today and get all your questions and hesitations answered, without the pressure."
  },
  "stickyCta": "Book a Free Consultation"
};

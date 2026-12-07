# Dallimore Trades: landing pages

Google Ads landing pages for **go.dallimoretrades.com.au**, built with Next.js (App Router, TypeScript).

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint    # ESLint (Next.js rules)
npm run typecheck
```

## Pages

| URL | What it is |
|---|---|
| `/` | Holding page: Dallimore logo centred on navy |
| `/bathroom-renovations` | Hub page for the whole service area (Geelong, Bellarine and the Surf Coast) |
| `/bathroom-renovations/geelong` · `/bellarine` · `/surf-coast` | Bathroom area pages |
| `/painting` | Painting hub (whole service area) |
| `/painting/geelong` · `/bellarine` · `/surf-coast` | Painting area pages (same template) |
| `/carpentry` | Carpentry page (whole service area; adds services and projects sections) |
| `/bathroom-renovations/thank-you` · `/painting/thank-you` · `/carpentry/thank-you` | Thank-you pages: the form sends people here (Google Ads conversion pages) |
| `/api/lead` | Lead endpoint for every form (POST); GET shows which email settings are present |

Any location not registered returns a 404.

## Where things live

```
app/
  layout.tsx                         fonts, noindex, Google Tag Manager, global CSS
  page.tsx                           holding page
  bathroom-renovations/page.tsx      hub page (whole service area)
  bathroom-renovations/[location]/   one route renders every bathroom location page
  painting/page.tsx                  painting hub (whole service area)
  painting/[location]/               one route renders every painting location page
  */thank-you/page.tsx               thank-you page per service
  api/lead/route.ts                  form endpoint: validates, filters spam, emails the lead
  globals.css                        all styles; brand tokens in :root
components/landing/                  one component per page section
content/
  types.ts                           the content shape every location follows
  areas.ts                           service areas and their place-name wording
  hub.ts                             bathroom hub: Geelong copy widened to the whole service area
  locations/geelong.ts               base bathroom copy, photos and FAQs
  locations/index.ts                 bathroom areas: Geelong page with place names swapped
  painting/geelong.ts                base painting copy and photos
  painting/index.ts                  painting hub + areas, built the same way
  carpentry.ts                       carpentry page copy
lib/
  leadEmail.ts                       the new-lead email (HTML + plain text)
  validation.ts                      form rules shared by the browser and the server
public/images, public/logos          photos (WebP) and logos (SVG)
```

## Editing copy

All copy is in `content/` (see above). Components never hold copy. Use `\n` in the hero headline for a line break, and a blank line (`\n\n`) in an FAQ answer to split paragraphs.

## Adding an area

Area pages share the Geelong copy and swap only the place names, so each page mentions its own area and nothing else.

1. Add the area to `content/areas.ts` (label, "the …" form, possessive, "right here …" line).
2. Register it in `content/locations/index.ts` and/or `content/painting/index.ts`.

It's live at `/bathroom-renovations/<key>` or `/painting/<key>` on the next deploy. For a page that needs different photos or copy, edit the returned object in its index file.

## Still to connect

- **CRM (optional):** forward leads from `app/api/lead/route.ts` to a CRM webhook, URL in an environment variable.
- **Live Google reviews (optional):** reviews come from the content files. For live ones, add a server route that calls the Places API (key kept server-side) and feed it to `components/landing/Reviews.tsx`.

## Fonts

Adobe Fonts kit `udc3paq`: Commuters Sans (headlines, subheadlines) and Greycliff CF (body). Add `go.dallimoretrades.com.au` (and your `*.netlify.app` address) to the kit's allowed domains in Adobe Fonts. Poppins (via `next/font`) is the fallback.

## SEO

Every page is `noindex, nofollow` (set in `app/layout.tsx`). They're for Google Ads traffic only. Don't also block the site in `robots.txt`, or Google can't see the noindex tag.

## Hosting (Netlify)

Settings are in `netlify.toml`. Netlify detects Next.js and runs it with its Next.js runtime: `/api/lead` becomes a Netlify Function and photos are served through Netlify's image CDN.

1. app.netlify.com → **Add new site → Import an existing project** → GitHub → `bramspencer/dallimore-trades`. Leave the build settings as detected.
2. Site → **Domain management** → add `go.dallimoretrades.com.au`.
3. At your DNS provider, add the record Netlify shows (usually `go` → CNAME → `<your-site>.netlify.app`). Netlify issues the HTTPS certificate automatically.
4. Email settings go in **Site configuration → Environment variables** (see below).

## Lead emails

Every form submission is logged (Netlify → Logs & metrics → Functions → Next.js Server Handler) and emailed via [Resend](https://resend.com). Submissions that fill the hidden spam-trap field are dropped.
Set these in Netlify → Site configuration → Environment variables, then **trigger a deploy**: the live site only sees variable changes after a new build.

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | API key from Resend |
| `LEAD_TO_EMAIL` | Inbox for new leads (comma-separate several) |
| `LEAD_FROM_EMAIL` | Optional. Sender on a domain verified in Resend, e.g. `Dallimore Trades <media@dallimoretrades.com.au>` |

Without `LEAD_FROM_EMAIL`, mail comes from Resend's test sender, which only delivers to the email address the Resend account was opened with.

# Dallimore Trades: landing pages

Google Ads landing pages for **go.dallimoretrades.com.au**, built with Next.js (App Router, TypeScript).

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Pages

| URL | What it is |
|---|---|
| `/` | Holding page: Dallimore logo centred on navy |
| `/bathroom-renovations` | Hub page for the whole service area (Geelong, Bellarine and the Surf Coast) |
| `/bathroom-renovations/geelong` | Geelong bathroom renovations landing page |
| `/painting/geelong` | Geelong painting landing page (same template) |
| `/api/lead` | Lead endpoint for both forms (POST) |

Any location not registered returns a 404.

## Where things live

```
app/
  layout.tsx                         fonts, noindex, global CSS
  page.tsx                           holding page
  bathroom-renovations/page.tsx      hub page (whole service area)
  bathroom-renovations/[location]/   one route renders every bathroom location page
  painting/[location]/               one route renders every painting location page
  api/lead/route.ts                  form endpoint (TODO: CRM + admin email)
  globals.css                        all styles; brand tokens in :root
components/landing/                  one component per page section
content/
  types.ts                           the content shape every location follows
  hub.ts                             hub page copy (Geelong, Bellarine and the Surf Coast)
  locations/geelong.ts               all Geelong copy, photos and FAQs
  locations/index.ts                 registry: URL segment → content
  painting/geelong.ts                Geelong painting copy (photos still to supply)
  painting/index.ts                  painting registry
emails/new-lead.html                 admin "new lead" email template
public/images, public/logos          photos (WebP) and logos (SVG)
```

## Editing copy

All copy is in `content/locations/<location>.ts`. Components never hold copy. Use `\n` in the hero headline for a line break, and a blank line (`\n\n`) in an FAQ answer to split paragraphs.

## Adding a location or suburb

1. Copy `content/locations/geelong.ts` to, say, `ocean-grove.ts`, and rename the export.
2. Change the copy, photos and before/afters for that area.
3. Register it in `content/locations/index.ts`: `"ocean-grove": oceanGrove`.

It's live at `/bathroom-renovations/ocean-grove` on the next deploy.

## Still to connect

- **Form endpoint:** `app/api/lead/route.ts`. Forward leads to the CRM and send `emails/new-lead.html` to the admin inbox. Keep keys and addresses in Netlify environment variables. Hidden fields already capture `utm_source`, `utm_campaign` and the page URL.
- **Live Google reviews:** `fetchGoogleReviews()` in `components/landing/Reviews.tsx`. Fetch from a server route so the API key stays private. Sample reviews show until then.
- **Meta description, form success message and review count:** placeholders in the content file.

## Fonts

Adobe Fonts kit `udc3paq`: Commuters Sans (headlines, subheadlines) and Greycliff CF (body). Add `go.dallimoretrades.com.au` (and your `*.netlify.app` address) to the kit's allowed domains in Adobe Fonts. Poppins (via `next/font`) is the fallback.

## SEO

Every page is `noindex, nofollow` (set in `app/layout.tsx`). They're for Google Ads traffic only. Don't also block the site in `robots.txt`, or Google can't see the noindex tag.

## Hosting (Netlify)

Settings are in `netlify.toml`. Netlify detects Next.js and runs it with its Next.js runtime: `/api/lead` becomes a Netlify Function and photos are served through Netlify's image CDN.

1. app.netlify.com → **Add new site → Import an existing project** → GitHub → `bramspencer/dallimore-trades`. Leave the build settings as detected.
2. Site → **Domain management** → add `go.dallimoretrades.com.au`.
3. At your DNS provider, add the record Netlify shows (usually `go` → CNAME → `<your-site>.netlify.app`). Netlify issues the HTTPS certificate automatically.
4. Form secrets (CRM webhook, admin inbox) go in **Site configuration → Environment variables**.

# Dallimore Trades: landing pages

Google Ads landing pages for **go.dallimoretrades.com.au**. Static HTML, CSS and vanilla JS. No build step.

## Structure

| Path | What it is |
|---|---|
| `/` | Holding page: Dallimore logo centred on navy |
| `/bathroom-renovations/geelong/` | Geelong bathroom renovations landing page |
| `/emails/new-lead.html` | Admin "new lead" email template (merge tags, not a live page) |
| `/assets/images/` | Photos (WebP) |
| `/assets/logos/` | Dark and light landscape logos (SVG) |

Planned: a generic `/bathroom-renovations/` page and suburb pages under `/bathroom-renovations/<suburb>/`.

## Editing copy

All copy on a landing page is in the `CONTENT` object at the top of its script. Edit the text there; the page renders every section from it. Use `\n` in a headline for a line break.

## Notes

- **Noindex:** every page has `noindex, nofollow`. They're for Google Ads traffic only. Don't also block the site in `robots.txt`, or Google can't see the noindex tag.
- **Fonts:** Adobe Fonts kit `udc3paq` (Commuters Sans for headlines, Greycliff CF for body). Add `go.dallimoretrades.com.au` to the kit's allowed domains in Adobe Fonts. Poppins is the fallback.
- **Forms:** front-end only. Connect the endpoint at the `TODO: connect form endpoint` comments. Hidden fields capture `utm_source`, `utm_campaign` and the page URL.
- **Reviews:** sample reviews for now. Live Google reviews connect in `fetchGoogleReviews()`.
- **Paths:** assets use relative paths, so the site works on the GitHub Pages URL and on the custom domain.

## Hosting (GitHub Pages)

Served from the `main` branch root. To use the custom domain:

1. Add a DNS record: `go` → CNAME → `bramspencer.github.io`
2. Repo Settings → Pages → Custom domain: `go.dallimoretrades.com.au`, then tick **Enforce HTTPS** once the certificate is issued.

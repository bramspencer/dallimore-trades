/* New-lead admin email (the only copy of the template; the design preview artifact was built from it).
   Every value is HTML-escaped before it goes in. */

export type LeadPayload = {
  name: string; phone: string; email: string; message: string;
  utm_source: string; utm_campaign: string; page_url: string; submitted_at: string;
};

import { AREAS, type AreaKey } from "@/content/areas";

const SERVICES: Record<string, string> = {
  "bathroom-renovations": "Bathroom Renovations",
  painting: "Painting",
  carpentry: "Carpentry",
};

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

/** "Painting" from https://…/painting/bellarine; falls back to "Website". */
export function serviceFrom(pageUrl: string) {
  try {
    const seg = new URL(pageUrl).pathname.split("/")[1] ?? "";
    return SERVICES[seg] ?? "Website";
  } catch {
    return "Website";
  }
}

/** The area page the lead came from: "Bellarine" from …/painting/bellarine.
 *  Service hub pages (/painting, /carpentry, /bathroom-renovations) cover the whole service area. */
export function locationFrom(pageUrl: string) {
  try {
    const [, service = "", area = ""] = new URL(pageUrl).pathname.split("/");
    if (area in AREAS) return AREAS[area as AreaKey].label;
    return service in SERVICES ? "Geelong, Bellarine & Surf Coast" : "Unknown";
  } catch {
    return "Unknown";
  }
}

/** Single-area labels, which also go in the subject line ("New Painting lead (Bellarine): …"). */
const AREAS_SHORT = new Set<string>(Object.values(AREAS).map((a) => a.label));

function melbourneTime(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-AU", { timeZone: "Australia/Melbourne", dateStyle: "medium", timeStyle: "short" });
}

export function leadEmail(l: LeadPayload) {
  const service = serviceFrom(l.page_url);
  const location = locationFrom(l.page_url);
  const area = AREAS_SHORT.has(location) ? ` (${location})` : "";
  const subject = `New ${service} lead${area}: ${l.name}`;
  const row = (label: string, html: string, pad = "0 0 6px 0") =>
    `<tr><td style="padding:${pad};"><strong>${label}:</strong> ${html}</td></tr>`;
  const link = (href: string, text: string) => `<a href="${href}" style="color:#7C5E1F;text-decoration:underline;">${text}</a>`;
  const source = [l.utm_source, l.utm_campaign].filter(Boolean).map(esc).join(" / ") || "Direct";

  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#ffffff;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff;"><tr><td align="center" style="padding:24px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#0F0C1E;">
<tr><td style="padding:0 0 12px 0;">Hi team,</td></tr>
<tr><td style="padding:0 0 20px 0;">A new ${esc(service)} lead has been received. Here are the details:</td></tr>
<tr><td style="border-top:3px solid #B1872C;font-size:0;line-height:0;height:16px;">&nbsp;</td></tr>
${row("Name", esc(l.name))}
${row("Phone", link(`tel:${esc(l.phone.replace(/\s/g, ""))}`, esc(l.phone)))}
${row("Email", link(`mailto:${esc(l.email)}`, esc(l.email)))}
${row("Location", esc(location))}
${row("Project", l.message ? esc(l.message).replace(/\n/g, "<br>") : "Not provided")}
${row("Page", l.page_url ? link(esc(l.page_url), esc(l.page_url)) : "Unknown")}
${row("Submitted", esc(melbourneTime(l.submitted_at)))}
${row("Source", source, "0 0 16px 0")}
<tr><td style="border-top:1px solid #E6DED2;font-size:0;line-height:0;height:16px;">&nbsp;</td></tr>
<tr><td style="font-size:12px;color:#8F877B;">Sent automatically by the landing page form. Reply to this email to respond to ${esc(l.name)}.</td></tr>
</table></td></tr></table></body></html>`;

  const text = [
    `New ${service} lead`,
    `Name: ${l.name}`, `Phone: ${l.phone}`, `Email: ${l.email}`,
    `Location: ${location}`,
    `Project: ${l.message || "Not provided"}`, `Page: ${l.page_url || "Unknown"}`,
    `Submitted: ${melbourneTime(l.submitted_at)}`, `Source: ${[l.utm_source, l.utm_campaign].filter(Boolean).join(" / ") || "Direct"}`,
  ].join("\n");

  return { subject, html, text };
}

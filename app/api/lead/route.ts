import { NextResponse } from "next/server";
import { leadEmail, type LeadPayload } from "@/lib/leadEmail";
import { BLANK_FORM, HONEYPOT, LEAD_RULES, isBlankLead } from "@/lib/validation";

/* Lead endpoint for every landing-page form.
   Emails each lead to the admin inbox via Resend (https://resend.com).
   Netlify → Site configuration → Environment variables (redeploy after changing any of them):
     RESEND_API_KEY   Resend API key (required to send)
     LEAD_TO_EMAIL    inbox(es) for new leads, comma-separated
     LEAD_FROM_EMAIL  optional sender, e.g. "Dallimore Trades <media@dallimoretrades.com.au>"
                      (domain must be verified in Resend; defaults to Resend's test sender)
   TODO: optional CRM webhook (e.g. POST to process.env.LEAD_WEBHOOK_URL). */

/** Coerces an untrusted JSON value to a trimmed string of at most `max` characters. */
const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Only http(s) URLs, so nothing like javascript: can end up as a link in the email. */
const safeUrl = (v: unknown) => {
  const s = str(v, 500);
  try {
    return ["http:", "https:"].includes(new URL(s).protocol) ? s : "";
  } catch {
    return "";
  }
};

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await req.json();
    if (!parsed || typeof parsed !== "object") throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Spam trap: a filled hidden field means a bot. Answer as if it worked so it doesn't retry.
  if (str(body[HONEYPOT])) return NextResponse.json({ ok: true });

  const name = str(body.name, 100);
  const phone = str(body.phone, 30);
  const email = str(body.email, 254);
  const message = str(body.message, 2000);
  // Every field is optional: filled-in fields must be valid, and a completely blank form is turned away.
  if (isBlankLead({ name, phone, email, message })) {
    return NextResponse.json({ ok: false, error: BLANK_FORM }, { status: 422 });
  }
  if (LEAD_RULES.name(name) || LEAD_RULES.phone(phone) || LEAD_RULES.email(email)) {
    return NextResponse.json({ ok: false, error: "Please check your details" }, { status: 422 });
  }

  const submitted = new Date(str(body.submitted_at, 40));
  const payload: LeadPayload = {
    name,
    phone,
    email,
    message,
    utm_source: str(body.utm_source, 100),
    utm_campaign: str(body.utm_campaign, 100),
    page_url: safeUrl(body.page_url),
    submitted_at: (Number.isNaN(submitted.getTime()) ? new Date() : submitted).toISOString(),
  };

  // Always logged (Netlify → Logs & metrics → Functions), so no lead is lost if the email fails.
  console.log("New lead", payload);

  const key = process.env.RESEND_API_KEY;
  const to = (process.env.LEAD_TO_EMAIL ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!key || to.length === 0) {
    console.warn("Lead email not sent: RESEND_API_KEY or LEAD_TO_EMAIL is not set");
    return NextResponse.json({ ok: true });
  }

  const { subject, html, text } = leadEmail(payload);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL || "Dallimore Trades <onboarding@resend.dev>",
        to,
        // Replies go to the enquirer when they left an email.
        ...(payload.email ? { reply_to: payload.email } : {}),
        subject,
        html,
        text,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("Lead email failed", res.status, await res.text());
  } catch (err) {
    console.error("Lead email failed", err);
  }

  // The visitor still gets the thank-you page: the lead is in the logs either way.
  return NextResponse.json({ ok: true });
}

/** Status check: GET /api/lead shows which email settings this deploy can see (never their values). */
export async function GET() {
  return NextResponse.json({
    RESEND_API_KEY: Boolean(process.env.RESEND_API_KEY),
    LEAD_TO_EMAIL: Boolean(process.env.LEAD_TO_EMAIL),
    LEAD_FROM_EMAIL: Boolean(process.env.LEAD_FROM_EMAIL),
  });
}

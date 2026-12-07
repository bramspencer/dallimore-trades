import { NextResponse } from "next/server";
import { leadEmail, type LeadPayload } from "@/lib/leadEmail";

/* Lead endpoint for every landing-page form.
   Emails each lead to the admin inbox via Resend (https://resend.com).
   Netlify → Site configuration → Environment variables:
     RESEND_API_KEY   Resend API key (required to send)
     LEAD_TO_EMAIL    inbox(es) for new leads, comma-separated
     LEAD_FROM_EMAIL  optional sender, e.g. "Dallimore Trades <leads@dallimoretrades.com.au>"
                      (domain must be verified in Resend; defaults to Resend's test sender)
   TODO: optional CRM webhook (e.g. POST to process.env.LEAD_WEBHOOK_URL). */

type Lead = {
  name?: string; phone?: string; email?: string; message?: string;
  utm_source?: string; utm_campaign?: string; page_url?: string; submitted_at?: string;
};

const PHONE = /^(\+?61|0)[2-478](?:[ -]?\d){8}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let lead: Lead;
  try {
    lead = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const name = (lead.name ?? "").trim();
  const phone = (lead.phone ?? "").trim();
  const email = (lead.email ?? "").trim();
  if (name.length < 2 || !PHONE.test(phone) || !EMAIL.test(email)) {
    return NextResponse.json({ ok: false, error: "Please check your details" }, { status: 422 });
  }

  const payload: LeadPayload = {
    name, phone, email,
    message: (lead.message ?? "").trim().slice(0, 2000),
    utm_source: lead.utm_source ?? "",
    utm_campaign: lead.utm_campaign ?? "",
    page_url: lead.page_url ?? "",
    submitted_at: lead.submitted_at ?? new Date().toISOString(),
  };

  // Always logged too (Netlify → Logs → Functions), so no lead is lost if the email fails.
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
        reply_to: payload.email,
        subject,
        html,
        text,
      }),
    });
    if (!res.ok) console.error("Lead email failed", res.status, await res.text());
  } catch (err) {
    console.error("Lead email failed", err);
  }

  // The visitor still sees the thank-you page: the lead is in the logs either way.
  return NextResponse.json({ ok: true });
}

/** Status check: GET /api/lead shows which email settings this deploy can see (never their values). */
export async function GET() {
  return NextResponse.json({
    RESEND_API_KEY: Boolean(process.env.RESEND_API_KEY),
    LEAD_TO_EMAIL: Boolean(process.env.LEAD_TO_EMAIL),
    LEAD_FROM_EMAIL: Boolean(process.env.LEAD_FROM_EMAIL),
    context: process.env.CONTEXT ?? "unknown",
  });
}

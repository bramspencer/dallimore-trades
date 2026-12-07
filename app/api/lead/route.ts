import { NextResponse } from "next/server";

/* Lead endpoint for both landing-page forms.
   TODO: connect the CRM / webhook and send the admin email.
   - Forward the lead to the CRM (e.g. POST to process.env.LEAD_WEBHOOK_URL).
   - Send emails/new-lead.html to the admin inbox, filling the merge tags:
     {{name}} {{phone}} {{email}} {{message}} {{submitted_at}} {{utm_source}} {{utm_campaign}}
   Keep keys and inbox addresses in environment variables (Netlify → Site configuration → Environment variables). */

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

  const payload = {
    name, phone, email,
    message: (lead.message ?? "").trim().slice(0, 2000),
    utm_source: lead.utm_source ?? "",
    utm_campaign: lead.utm_campaign ?? "",
    page_url: lead.page_url ?? "",
    submitted_at: lead.submitted_at ?? new Date().toISOString(),
  };

  // TODO: connect form endpoint. Until then the lead is only logged (visible in Netlify → Logs → Functions).
  console.log("New lead", payload);

  return NextResponse.json({ ok: true });
}

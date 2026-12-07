"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { LandingContent } from "@/content/types";
import { Icon } from "./Icon";
import { ContactRow, GoogleRating } from "./Shared";

type Field = "name" | "phone" | "email";

const THANK_YOU_SECTIONS = ["bathroom-renovations", "painting", "carpentry"];

const RULES: Record<Field, (v: string) => string | null> = {
  name: (v) => (v.trim().length >= 2 ? null : "Please enter your name."),
  phone: (v) => (/^(\+?61|0)[2-478](?:[ -]?\d){8}$/.test(v.trim()) ? null : "Please enter a valid Australian phone number."),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? null : "Please enter a valid email address."),
};

const LABELS: Record<Field, { label: string; type: string; auto: string }> = {
  name: { label: "Name", type: "text", auto: "name" },
  phone: { label: "Phone", type: "tel", auto: "tel" },
  email: { label: "Email", type: "email", auto: "email" },
};

/** The one shared lead form. Rendered in the hero (desktop) and the CTA block, so both stay identical.
 *  Posts to /api/lead, which forwards to the CRM and sends the admin email (emails/new-lead.html). */
export function LeadForm({ c, id, level = 3 }: { c: LandingContent; id: "hero-form" | "cta-form"; level?: 2 | 3 }) {
  const f = c.form;
  const [values, setValues] = useState<Record<Field, string>>({ name: "", phone: "", email: "" });
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<Field, string | null>>({ name: null, phone: null, email: null });
  const [hidden, setHidden] = useState({ utm_source: "", utm_campaign: "", page_url: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const refs = { name: useRef<HTMLInputElement>(null), phone: useRef<HTMLInputElement>(null), email: useRef<HTMLInputElement>(null) };
  const successRef = useRef<HTMLDivElement>(null);
  const Title = `h${level}` as "h2" | "h3";

  // Hidden fields: UTM parameters and page URL, for the new-lead email.
  useEffect(() => {
    const qs = new URLSearchParams(window.location.search);
    setHidden({ utm_source: qs.get("utm_source") ?? "", utm_campaign: qs.get("utm_campaign") ?? "", page_url: window.location.href });
  }, []);

  useEffect(() => {
    if (status === "done") successRef.current?.focus();
  }, [status]);

  const check = (k: Field, v = values[k]) => {
    const err = RULES[k](v);
    setErrors((e) => ({ ...e, [k]: err }));
    return err === null;
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const fields: Field[] = ["name", "phone", "email"];
    const ok = fields.map((k) => check(k));
    const firstBad = fields[ok.indexOf(false)];
    if (firstBad) return refs[firstBad].current?.focus();
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, message, ...hidden, submitted_at: new Date().toISOString() }),
      });
      if (!res.ok) return setStatus("failed");
      // Each service has a thank-you page (used for Google Ads conversion tracking).
      const section = window.location.pathname.split("/")[1];
      if (THANK_YOU_SECTIONS.includes(section)) return window.location.assign(`/${section}/thank-you`);
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <div className="form-card" id={`${id}-card`}>
        {status === "done" ? (
          <div className="success" role="status" tabIndex={-1} ref={successRef}>
            <Icon name="successCheck" />
            <Title className="form-title">{f.successTitle}</Title>
            <p>{f.successBody}</p>
          </div>
        ) : (
          <form id={id} className="lead-form" noValidate onSubmit={onSubmit}>
            <Title className="form-title" id={`${id}-title`}>{f.title}</Title>
            <p className="form-sub">{f.sub}</p>
            {(["name", "phone", "email"] as Field[]).map((k) => (
              <div className="field" key={k}>
                <label htmlFor={`${id}-${k}`}>{LABELS[k].label}</label>
                <input
                  ref={refs[k]}
                  id={`${id}-${k}`}
                  name={k}
                  type={LABELS[k].type}
                  autoComplete={LABELS[k].auto}
                  inputMode={k === "phone" ? "tel" : undefined}
                  placeholder={f.placeholders[k]}
                  required
                  value={values[k]}
                  aria-invalid={errors[k] ? true : undefined}
                  aria-describedby={`${id}-${k}-err`}
                  onChange={(e) => {
                    const v = e.target.value;
                    setValues((s) => ({ ...s, [k]: v }));
                    if (errors[k]) check(k, v);
                  }}
                  onBlur={(e) => e.target.value && check(k, e.target.value)}
                />
                <div className="err" id={`${id}-${k}-err`} aria-live="polite">{errors[k] ?? ""}</div>
              </div>
            ))}
            <div className="field">
              <label htmlFor={`${id}-message`}>{f.messageLabel}</label>
              <textarea id={`${id}-message`} name="message" rows={4} maxLength={2000}
                placeholder={f.placeholders.message} value={message} onChange={(e) => setMessage(e.target.value)} />
            </div>
            <input type="hidden" name="utm_source" value={hidden.utm_source} />
            <input type="hidden" name="utm_campaign" value={hidden.utm_campaign} />
            <input type="hidden" name="page_url" value={hidden.page_url} />
            <button className="btn" type="submit" disabled={status === "sending"}>{f.submit}</button>
            {status === "failed" && (
              <p className="err" role="alert" style={{ color: "var(--red)", textAlign: "center", margin: "10px 0 0", fontSize: 14 }}>
                Something went wrong. Please call {c.brand.phone} or try again.
              </p>
            )}
            <ContactRow c={c} />
            <hr />
            <GoogleRating c={c} />
          </form>
        )}
      </div>
      <p className="privacy">
        {f.privacy.text} <a href={f.privacy.url}>{f.privacy.linkText}</a>
      </p>
    </>
  );
}

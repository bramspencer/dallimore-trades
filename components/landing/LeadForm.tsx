"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { LandingContent } from "@/content/types";
import { BLANK_FORM, HONEYPOT, LEAD_RULES, isBlankLead, type LeadField as Field } from "@/lib/validation";
import { Icon } from "./Icon";
import { ContactRow, GoogleRating } from "./Shared";

/** Sections with their own /<section>/thank-you page (the Google Ads conversion pages). */
const THANK_YOU_SECTIONS = ["bathroom-renovations", "painting", "carpentry"];
const FIELDS: Field[] = ["name", "phone", "email"];

const LABELS: Record<Field, { label: string; type: string; auto: string }> = {
  name: { label: "Name", type: "text", auto: "name" },
  phone: { label: "Phone", type: "tel", auto: "tel" },
  email: { label: "Email", type: "email", auto: "email" },
};

/** The one shared lead form, rendered in the hero (desktop) and the CTA block so both stay identical.
 *  Posts JSON to /api/lead (which emails the lead), then goes to the section's thank-you page. */
export function LeadForm({ c, id, level = 3 }: { c: LandingContent; id: "hero-form" | "cta-form"; level?: 2 | 3 }) {
  const f = c.form;
  const [values, setValues] = useState<Record<Field, string>>({ name: "", phone: "", email: "" });
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<Field, string | null>>({ name: null, phone: null, email: null });
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const refs = { name: useRef<HTMLInputElement>(null), phone: useRef<HTMLInputElement>(null), email: useRef<HTMLInputElement>(null) };
  const successRef = useRef<HTMLDivElement>(null);
  const Title = `h${level}` as "h2" | "h3";

  useEffect(() => {
    if (status === "done") successRef.current?.focus();
  }, [status]);

  const check = (k: Field, v = values[k]) => {
    const err = LEAD_RULES[k](v);
    setErrors((e) => ({ ...e, [k]: err }));
    return err === null;
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    // Every field is optional: only filled-in fields are checked, and only a blank form is stopped.
    if (isBlankLead({ ...values, message })) {
      setErrors((e) => ({ ...e, phone: BLANK_FORM }));
      return refs.phone.current?.focus();
    }
    const ok = FIELDS.map((k) => check(k));
    const firstBad = FIELDS[ok.indexOf(false)];
    if (firstBad) return refs[firstBad].current?.focus();
    setStatus("sending");
    const qs = new URLSearchParams(window.location.search);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          message,
          [HONEYPOT]: trap,
          // Where the lead came from, for the new-lead email.
          utm_source: qs.get("utm_source") ?? "",
          utm_campaign: qs.get("utm_campaign") ?? "",
          page_url: window.location.href,
          submitted_at: new Date().toISOString(),
        }),
      });
      if (!res.ok) return setStatus("failed");
      // Full page load (not client routing) so GTM records a normal page view for the conversion.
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
            {FIELDS.map((k) => (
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
            {/* Spam trap: off-screen, skipped by keyboard and autofill. Bots fill it; people never see it. */}
            <div className="hp" aria-hidden="true">
              <label htmlFor={`${id}-${HONEYPOT}`}>Leave this empty</label>
              <input id={`${id}-${HONEYPOT}`} name={HONEYPOT} type="text" tabIndex={-1} autoComplete="off"
                value={trap} onChange={(e) => setTrap(e.target.value)} />
            </div>
            <button className="btn" type="submit" disabled={status === "sending"}>{f.submit}</button>
            {status === "failed" && (
              <p className="err form-error" role="alert">
                Something went wrong. Please call {c.brand.phone} or try again.
              </p>
            )}
            {/* Phones show John + the stars in the hero itself, so the hero form drops them there (CSS). */}
            <div className="form-extras">
              <ContactRow c={c} />
              <hr />
              <GoogleRating c={c} />
            </div>
          </form>
        )}
      </div>
      <p className="privacy">
        {f.privacy.text} <a href={f.privacy.url}>{f.privacy.linkText}</a>
      </p>
    </>
  );
}

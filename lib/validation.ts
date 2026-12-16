/* Lead form validation, shared by the browser form and the /api/lead route
   so the two can never disagree about what counts as a valid enquiry.

   Every field is optional. A field is only checked if it's filled in, and only a
   completely blank form is turned away (same approach as the Manning landing pages). */

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type LeadField = "name" | "phone" | "email";

/** Returns an error message, or null when the value is empty or valid. */
export const LEAD_RULES: Record<LeadField, (v: string) => string | null> = {
  name: (v) => (!v.trim() || v.trim().length >= 2 ? null : "Please enter your name."),
  // Any phone format with at least 8 digits (mobile, landline, +61, spaces, brackets).
  phone: (v) => {
    const s = v.trim();
    return !s || (/^[+()\d\s-]+$/.test(s) && s.replace(/\D/g, "").length >= 8) ? null : "Please enter a valid phone number.";
  },
  email: (v) => (!v.trim() || EMAIL.test(v.trim()) ? null : "Please enter a valid email address."),
};

/** Shown (on the phone field) when the whole form is empty. */
export const BLANK_FORM = "Please fill in at least one field so we can reach you.";

export const isBlankLead = (l: { name: string; phone: string; email: string; message: string }) =>
  !l.name.trim() && !l.phone.trim() && !l.email.trim() && !l.message.trim();

/** Name of the hidden spam-trap field. People never see or fill it; form bots usually do. */
export const HONEYPOT = "company";

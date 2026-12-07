/* Lead form validation, shared by the browser form and the /api/lead route
   so the two can never disagree about what counts as a valid enquiry. */

export const AU_PHONE = /^(\+?61|0)[2-478](?:[ -]?\d){8}$/;
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type LeadField = "name" | "phone" | "email";

/** Returns an error message, or null when the value is valid. */
export const LEAD_RULES: Record<LeadField, (v: string) => string | null> = {
  name: (v) => (v.trim().length >= 2 ? null : "Please enter your name."),
  phone: (v) => (AU_PHONE.test(v.trim()) ? null : "Please enter a valid Australian phone number."),
  email: (v) => (EMAIL.test(v.trim()) ? null : "Please enter a valid email address."),
};

/** Name of the hidden spam-trap field. People never see or fill it; form bots usually do. */
export const HONEYPOT = "company";

import type { Metadata } from "next";
import { ThankYou } from "@/components/landing/ThankYou";
import { carpentry } from "@/content/carpentry";

/** /carpentry/thank-you: shown after a form submission (Google Ads conversion page). */
export const metadata: Metadata = { title: "Thank you – Carpentry – Dallimore Trades" };

export default function CarpentryThankYou() {
  return <ThankYou c={carpentry} backHref="/carpentry" backLabel="Back to carpentry" />;
}

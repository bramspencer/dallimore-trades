import type { Metadata } from "next";
import { ThankYou } from "@/components/landing/ThankYou";
import { hub } from "@/content/hub";

/** /bathroom-renovations/thank-you: shown after a form submission (Google Ads conversion page). */
export const metadata: Metadata = { title: "Thank you – Bathroom Renovations – Dallimore Trades" };

export default function BathroomRenovationsThankYou() {
  return <ThankYou c={hub} backHref="/bathroom-renovations" backLabel="Back to bathroom renovations" />;
}

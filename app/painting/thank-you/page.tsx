import type { Metadata } from "next";
import { ThankYou } from "@/components/landing/ThankYou";
import { paintingHubContent } from "@/content/painting";

/** /painting/thank-you: shown after a form submission (Google Ads conversion page). */
export const metadata: Metadata = { title: "Thank you – Painting – Dallimore Trades" };

export default function PaintingThankYou() {
  return <ThankYou c={paintingHubContent} backHref="/painting" backLabel="Back to painting" />;
}

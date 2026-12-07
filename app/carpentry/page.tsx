import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/LandingPage";
import { carpentry } from "@/content/carpentry";

/** Carpentry hub: /carpentry. Whole service area (Geelong, Bellarine, Surf Coast). */
export const metadata: Metadata = { title: carpentry.meta.title, description: carpentry.meta.description };

export default function CarpentryHub() {
  return <LandingPage c={carpentry} />;
}

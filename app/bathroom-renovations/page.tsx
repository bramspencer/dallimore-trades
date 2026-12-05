import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/LandingPage";
import { hub } from "@/content/hub";

/** Generic hub: /bathroom-renovations. Whole service area (Geelong, Bellarine, Surf Coast). */
export const metadata: Metadata = { title: hub.meta.title, description: hub.meta.description };

export default function BathroomRenovationsHub() {
  return <LandingPage c={hub} />;
}

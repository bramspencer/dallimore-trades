import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/LandingPage";
import { paintingHubContent } from "@/content/painting";

/** Generic hub: /painting. Whole service area (Geelong, Bellarine, Surf Coast). */
export const metadata: Metadata = { title: paintingHubContent.meta.title, description: paintingHubContent.meta.description };

export default function PaintingHub() {
  return <LandingPage c={paintingHubContent} />;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/landing/LandingPage";
import { carpentryLocations } from "@/content/carpentry-locations";

type Params = { location: string };

// Only the registered locations exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return Object.keys(carpentryLocations).map((location) => ({ location }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const c = carpentryLocations[(await params).location];
  if (!c) return {};
  return { title: c.meta.title, description: c.meta.description };
}

export default async function CarpentryLocationPage({ params }: { params: Promise<Params> }) {
  const c = carpentryLocations[(await params).location];
  if (!c) notFound();
  return <LandingPage c={c} />;
}

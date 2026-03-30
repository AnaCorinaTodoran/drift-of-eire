import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getLocationBySlug,
  getAllLocationSlugs,
} from "@/lib/locations-data";
import LocationContent from "./LocationContent";

export async function generateStaticParams() {
  return getAllLocationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return { title: "Location Not Found" };
  return {
    title: `${location.name} | Drift of Éire`,
    description: location.shortDescription,
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();
  return <LocationContent location={location} />;
}

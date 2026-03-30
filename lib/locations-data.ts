import { locations } from "#site/content";

export type Location = (typeof locations)[number];

export function getAllLocations() {
  return locations;
}

export function getLocationBySlug(slug: string) {
  return locations.find((l) => l.slug === slug);
}

export function getAllLocationSlugs() {
  return locations.map((l) => l.slug);
}

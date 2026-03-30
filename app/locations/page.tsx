import { getAllLocations } from "@/lib/locations-data";
import LocationsContent from "./LocationsContent";

export const metadata = {
  title: "Locations | Drift of Éire",
  description: "Every stone, every wave, every sheep-blocked road has a tale.",
};

export default function LocationsPage() {
  const locations = getAllLocations().map((l) => ({
    slug: l.slug,
    name: l.name,
    county: l.county,
    thumbnail: l.thumbnail,
    heroImage: l.heroImage,
    tag: l.tag,
    emoji: l.emoji,
    shortDescription: l.shortDescription,
    fairyRating: l.fairyRating,
  }));

  return <LocationsContent locations={locations} />;
}

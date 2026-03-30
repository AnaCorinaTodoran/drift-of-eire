import { getAllPosts } from "@/lib/posts";
import { getAllLocations } from "@/lib/locations-data";
import { counties } from "@/lib/counties";
import CountiesContent from "./CountiesContent";

export const metadata = {
  title: "Counties | Drift of Éire",
  description:
    "Explore Ireland county by county — discover stories, locations, and culture across all 32 counties.",
};

export default function CountiesPage() {
  const posts = getAllPosts();
  const locations = getAllLocations();

  const countyData = counties.map((c) => {
    const postCount = posts.filter((p) => p.county === c.slug).length;
    const locationCount = locations.filter((l) => l.county === c.slug).length;
    return {
      ...c,
      postCount,
      locationCount,
      totalContent: postCount + locationCount,
    };
  });

  return <CountiesContent counties={countyData} />;
}

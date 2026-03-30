import { getAllPosts } from "@/lib/posts";
import { getAllLocations } from "@/lib/locations-data";
import HomeContent from "./HomeContent";

export default function HomePage() {
  const posts = getAllPosts();
  const locations = getAllLocations();

  // Featured: take the first 6 posts (already sorted by date desc)
  const featured = posts.slice(0, 6).map((p) => ({
    slug: p.slug,
    title: p.title,
    thumbnail: p.thumbnail,
    category: p.category,
    emoji: p.emoji,
  }));

  // Recent drifts: mix of posts and locations for the horizontal scroll
  const recentPosts = posts.slice(0, 10).map((p) => ({
    slug: `/posts/${p.slug}`,
    title: p.title,
    image: p.heroImage,
    type: "post" as const,
  }));
  const recentLocations = locations.slice(0, 4).map((l) => ({
    slug: `/locations/${l.slug}`,
    title: l.name,
    image: l.heroImage,
    type: "location" as const,
  }));

  // Interleave posts and locations
  const recentDrifts: Array<{ slug: string; title: string; image: string; type: "post" | "location" }> = [];
  let pi = 0,
    li = 0;
  while (pi < recentPosts.length || li < recentLocations.length) {
    if (pi < recentPosts.length) recentDrifts.push(recentPosts[pi++]);
    if (pi < recentPosts.length) recentDrifts.push(recentPosts[pi++]);
    if (li < recentLocations.length) recentDrifts.push(recentLocations[li++]);
  }

  return (
    <HomeContent
      featured={featured}
      recentDrifts={recentDrifts}
      postCount={posts.length}
      locationCount={locations.length}
    />
  );
}

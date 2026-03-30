import { getAllPosts } from "@/lib/posts";
import { getAllLocations } from "@/lib/locations-data";
import { categories } from "@/lib/categories";
import ExploreContent from "./ExploreContent";

export const metadata = {
  title: "Explore | Drift of Éire",
  description: "Browse everything — posts, locations, and stories from across Ireland.",
};

export default function ExplorePage() {
  const posts = getAllPosts().map((p) => ({
    slug: p.slug,
    title: p.title,
    thumbnail: p.thumbnail,
    category: p.category,
    emoji: p.emoji,
    type: "post" as const,
    href: `/posts/${p.slug}`,
  }));

  const locations = getAllLocations().map((l) => ({
    slug: l.slug,
    title: l.name,
    thumbnail: l.thumbnail,
    category: [l.tag.toLowerCase().replace(/\s+/g, "-")],
    emoji: l.emoji,
    type: "location" as const,
    href: `/locations/${l.slug}`,
  }));

  const categoryList = categories.map((c) => ({
    slug: c.slug,
    label: c.label,
    emoji: c.emoji,
  }));

  return (
    <ExploreContent
      items={[...posts, ...locations]}
      categories={categoryList}
    />
  );
}

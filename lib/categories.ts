export const categories = [
  { slug: "pubs-city", label: "Pubs & City", emoji: "🍺" },
  { slug: "countryside", label: "Countryside", emoji: "🐑" },
  { slug: "food", label: "Food", emoji: "🍞" },
  { slug: "coastal", label: "Coastal", emoji: "🌊" },
  { slug: "folklore", label: "Folklore", emoji: "🧚" },
  { slug: "night", label: "Night", emoji: "🌙" },
  { slug: "attractions", label: "Attractions", emoji: "🏰" },
  { slug: "culture", label: "Culture", emoji: "🎵" },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

import { defineConfig, defineCollection, s } from "velite";

const posts = defineCollection({
  name: "Post",
  pattern: "posts/**/*.mdx",
  schema: s.object({
    title: s.string(),
    slug: s.slug("posts"),
    subtitle: s.string().optional(),
    date: s.string(),
    readTime: s.string(),
    category: s.array(s.string()),
    county: s.string(),
    heroImage: s.string(),
    thumbnail: s.string(),
    location: s.string(),
    emoji: s.string(),
    excerpt: s.string(),
    featured: s.boolean().default(false),
    content: s.mdx(),
  }),
});

const locations = defineCollection({
  name: "Location",
  pattern: "locations/**/*.mdx",
  schema: s.object({
    name: s.string(),
    slug: s.slug("locations"),
    county: s.string(),
    heroImage: s.string(),
    thumbnail: s.string(),
    tag: s.string(),
    emoji: s.string(),
    coordinates: s.string(),
    shortDescription: s.string(),
    bestTime: s.string(),
    fairyRating: s.number(),
    sheepDensity: s.string(),
    nearestPub: s.string(),
    tips: s.array(s.string()),
    gallery: s.array(s.object({ src: s.string(), alt: s.string() })),
    content: s.mdx(),
  }),
});

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:6].[ext]",
    clean: true,
  },
  collections: { posts, locations },
});

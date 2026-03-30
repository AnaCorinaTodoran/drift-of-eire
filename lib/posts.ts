import { posts } from "#site/content";

export type Post = (typeof posts)[number];

export function getAllPosts() {
  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string) {
  return getAllPosts().filter((p) => p.category.includes(category));
}

export function getPostsByCounty(county: string) {
  return getAllPosts().filter((p) => p.county === county);
}

export function getAllCategories() {
  const cats = new Set<string>();
  posts.forEach((p) => p.category.forEach((c) => cats.add(c)));
  return Array.from(cats).sort();
}

export function getAllCounties() {
  const counties = new Set<string>();
  posts.forEach((p) => counties.add(p.county));
  return Array.from(counties).sort();
}

export function paginatePosts(
  allPosts: Post[],
  page: number,
  perPage = 12
) {
  const totalPages = Math.ceil(allPosts.length / perPage);
  const paginated = allPosts.slice((page - 1) * perPage, page * perPage);
  return { posts: paginated, totalPages, currentPage: page };
}

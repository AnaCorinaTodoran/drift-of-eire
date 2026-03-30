import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPostsByCategory, paginatePosts, getAllCategories } from "@/lib/posts";
import { getCategoryBySlug } from "@/lib/categories";
import PostGrid from "@/components/PostGrid";
import Pagination from "@/components/Pagination";
import Section from "@/components/Section";
import TextReveal from "@/components/TextReveal";

export async function generateStaticParams() {
  return getAllCategories().map((cat) => ({ category: cat }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const catInfo = getCategoryBySlug(category);
  const label = catInfo ? catInfo.label : category;

  return {
    title: `${label} | Drift of Éire`,
    description: `Stories about ${label.toLowerCase()} in Ireland.`,
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { category } = await params;
  const { page: pageParam } = await searchParams;
  const catInfo = getCategoryBySlug(category);
  const allPosts = getPostsByCategory(category);

  if (allPosts.length === 0 && !catInfo) notFound();

  const page = Math.max(1, parseInt(pageParam || "1", 10));
  const { posts, totalPages, currentPage } = paginatePosts(allPosts, page);
  const label = catInfo ? catInfo.label : category;
  const emoji = catInfo ? catInfo.emoji : "";

  return (
    <>
      <div className="pt-32 pb-4 px-6 lg:px-10 max-w-7xl mx-auto">
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#c8a96e] block mb-4">
          {emoji} Category
        </span>
        <TextReveal
          tag="h1"
          className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-[1.05]"
        >
          {label}
        </TextReveal>
        <p className="text-[#9a8e7f] text-lg max-w-xl mt-4 font-serif italic">
          {allPosts.length} {allPosts.length === 1 ? "story" : "stories"} in this category.
        </p>
      </div>

      <Section>
        <PostGrid posts={posts} basePath={`/category/${category}`} />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          basePath={`/category/${category}`}
        />
      </Section>
    </>
  );
}

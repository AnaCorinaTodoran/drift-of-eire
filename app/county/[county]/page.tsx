import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPostsByCounty, paginatePosts, getAllCounties } from "@/lib/posts";
import { getCountyBySlug } from "@/lib/counties";
import PostGrid from "@/components/PostGrid";
import Pagination from "@/components/Pagination";
import Section from "@/components/Section";
import TextReveal from "@/components/TextReveal";

export async function generateStaticParams() {
  return getAllCounties().map((county) => ({ county }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ county: string }>;
}): Promise<Metadata> {
  const { county } = await params;
  const countyInfo = getCountyBySlug(county);
  const label = countyInfo ? countyInfo.label : county;

  return {
    title: `${label} | Drift of Éire`,
    description: `Stories from ${label}, Ireland.`,
  };
}

export default async function CountyPage({
  params,
  searchParams,
}: {
  params: Promise<{ county: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { county } = await params;
  const { page: pageParam } = await searchParams;
  const countyInfo = getCountyBySlug(county);
  const allPosts = getPostsByCounty(county);

  if (allPosts.length === 0 && !countyInfo) notFound();

  const page = Math.max(1, parseInt(pageParam || "1", 10));
  const { posts, totalPages, currentPage } = paginatePosts(allPosts, page);
  const label = countyInfo ? countyInfo.label : county;

  return (
    <>
      <div className="pt-32 pb-4 px-6 lg:px-10 max-w-7xl mx-auto">
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#c8a96e] block mb-4">
          ☘️ County
        </span>
        <TextReveal
          tag="h1"
          className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-[1.05]"
        >
          {label}
        </TextReveal>
        <p className="text-[#9a8e7f] text-lg max-w-xl mt-4 font-serif italic">
          {allPosts.length} {allPosts.length === 1 ? "story" : "stories"} from {label}.
        </p>
      </div>

      <Section>
        <PostGrid posts={posts} basePath={`/county/${county}`} />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          basePath={`/county/${county}`}
        />
      </Section>
    </>
  );
}

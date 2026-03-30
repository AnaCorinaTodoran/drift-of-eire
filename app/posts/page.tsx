import { getAllPosts, paginatePosts } from "@/lib/posts";
import PostGrid from "@/components/PostGrid";
import Pagination from "@/components/Pagination";
import Section from "@/components/Section";
import TextReveal from "@/components/TextReveal";

export const metadata = {
  title: "Posts | Drift of Éire",
  description: "Long-form stories about Ireland — the places, people, pints, and occasional supernatural encounters.",
};

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, parseInt(pageParam || "1", 10));
  const allPosts = getAllPosts();
  const { posts, totalPages, currentPage } = paginatePosts(allPosts, page);

  return (
    <>
      <div className="pt-32 pb-4 px-6 lg:px-10 max-w-7xl mx-auto">
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#c8a96e] block mb-4">
          Posts
        </span>
        <TextReveal
          tag="h1"
          className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-[1.05]"
        >
          Tales From the Drift
        </TextReveal>
        <p className="text-[#9a8e7f] text-lg max-w-xl mt-4 font-serif italic">
          Long-form stories about the places, people, pints, and occasional
          supernatural encounters along the way.
        </p>
      </div>

      <Section>
        <PostGrid posts={posts} basePath="/posts" />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          basePath="/posts"
        />
      </Section>
    </>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Post } from "@/lib/posts";
import { getAllPosts } from "@/lib/posts";
import { getCategoryBySlug } from "@/lib/categories";
import { getCountyBySlug } from "@/lib/counties";
import ParallaxImage from "@/components/ParallaxImage";
import MDXContent from "@/components/mdx/MDXContent";

export default function PostContent({ post }: { post: Post }) {
  const allPosts = getAllPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === post.slug);
  const nextPost = allPosts[(currentIndex + 1) % allPosts.length];
  const prevPost =
    allPosts[(currentIndex - 1 + allPosts.length) % allPosts.length];

  const catLabel = post.category
    .map((c) => {
      const info = getCategoryBySlug(c);
      return info ? `${info.emoji} ${info.label}` : c;
    })
    .join(" · ");

  const countyInfo = getCountyBySlug(post.county);
  const countyLabel = countyInfo ? countyInfo.label : post.county;

  return (
    <>
      {/* Hero */}
      <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <ParallaxImage
          src={post.heroImage}
          alt={post.title}
          speed={0.3}
          overlay
          priority
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a] via-[#0d0c0a]/30 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-3xl mx-auto px-6 pb-16 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{post.emoji}</span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#c8a96e]">
                  {catLabel}
                </span>
                <span className="text-[#9a8e7f]/30">·</span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f]">
                  {post.location}, {countyLabel}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#f0ebe3] leading-[1.1] mb-4">
                {post.title}
              </h1>
              {post.subtitle && (
                <p className="text-[#9a8e7f] font-serif italic text-lg">
                  {post.subtitle}
                </p>
              )}
              <div className="flex items-center gap-4 mt-6 text-xs text-[#9a8e7f]/50 tracking-wider">
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readTime} read</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <article className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        {/* Excerpt / lead */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-xl md:text-2xl font-serif text-[#e8d5b5] leading-relaxed mb-12"
        >
          {post.excerpt}
        </motion.p>

        <div className="w-16 h-px bg-gradient-to-r from-[#c8a96e] to-[#4A7C59] mb-12" />

        {/* MDX content */}
        <MDXContent code={post.content} />
      </article>

      {/* Navigation */}
      <section className="border-t border-[#e8d5b5]/5 py-16">
        <div className="max-w-3xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link
              href={`/posts/${prevPost.slug}`}
              className="group glass-warm rounded-xl p-6 transition-all duration-300 hover:border-[#c8a96e]/20"
            >
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f] block mb-2">
                ← Previous
              </span>
              <span className="font-serif text-lg text-[#e8d5b5] group-hover:text-[#c8a96e] transition-colors">
                {prevPost.title}
              </span>
            </Link>
            <Link
              href={`/posts/${nextPost.slug}`}
              className="group glass-warm rounded-xl p-6 text-right transition-all duration-300 hover:border-[#c8a96e]/20"
            >
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f] block mb-2">
                Next →
              </span>
              <span className="font-serif text-lg text-[#e8d5b5] group-hover:text-[#c8a96e] transition-colors">
                {nextPost.title}
              </span>
            </Link>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/posts"
              className="text-sm text-[#9a8e7f] hover:text-[#c8a96e] transition-colors"
            >
              ← All Posts
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

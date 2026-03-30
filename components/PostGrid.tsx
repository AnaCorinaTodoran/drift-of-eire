"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Post } from "@/lib/posts";
import { getCategoryBySlug } from "@/lib/categories";

function categoryLabels(categories: string[]) {
  return categories
    .map((c) => {
      const info = getCategoryBySlug(c);
      return info ? `${info.emoji} ${info.label}` : c;
    })
    .join(" · ");
}

function PostCard({ post, index }: { post: Post; index: number }) {
  const catLabel = categoryLabels(post.category);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link href={`/posts/${post.slug}`} className="group block">
        <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-5">
          <Image
            src={post.thumbnail}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute top-3 left-3 glass-warm rounded-full px-3 py-1">
            <span className="text-[10px] tracking-wider text-[#c8a96e]">
              {catLabel}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f]">
            {post.date}
          </span>
          <span className="text-[#9a8e7f]/30">·</span>
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f]">
            {post.readTime}
          </span>
        </div>
        <h3 className="text-xl font-serif font-bold text-[#f0ebe3] mb-2 group-hover:text-[#c8a96e] transition-colors">
          {post.title}
        </h3>
        <p className="text-[#9a8e7f] text-sm leading-relaxed line-clamp-2">
          {post.excerpt}
        </p>
      </Link>
    </motion.article>
  );
}

export default function PostGrid({
  posts,
  basePath = "/posts",
}: {
  posts: Post[];
  basePath?: string;
}) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-[#9a8e7f] font-serif italic text-lg">
          No posts yet. The stories are still brewing. ☘️
        </p>
      </div>
    );
  }

  const featured = posts[0];
  const rest = posts.slice(1);
  const catLabel = categoryLabels(featured.category);

  return (
    <>
      {/* Featured post — hero card */}
      <Link href={`/posts/${featured.slug}`} className="group block mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative aspect-[21/9] rounded-2xl overflow-hidden"
        >
          <Image
            src={featured.heroImage}
            alt={featured.title}
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a]/90 via-[#0d0c0a]/30 to-transparent" />
          <div className="absolute inset-0 flex items-end p-8 md:p-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xl">{featured.emoji}</span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#c8a96e]">
                  {catLabel}
                </span>
                <span className="text-[#9a8e7f]/30">·</span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f]">
                  {featured.date}
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#f0ebe3] mb-3 group-hover:text-[#e8d5b5] transition-colors">
                {featured.title}
              </h2>
              <p className="text-[#9a8e7f] text-base hidden md:block">
                {featured.excerpt}
              </p>
            </div>
          </div>
        </motion.div>
      </Link>

      {/* Grid */}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rest.map((post, i) => (
            <PostCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      )}
    </>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Story, StoryBlock } from "@/lib/stories";
import { stories } from "@/lib/stories";
import ParallaxImage from "@/components/ParallaxImage";

function Block({ block, index }: { block: StoryBlock; index: number }) {
  const delay = Math.min(index * 0.05, 0.3);

  if (block.type === "text") {
    return (
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
        className="text-[#9a8e7f] text-lg leading-[1.85] mb-8"
      >
        {block.body}
      </motion.p>
    );
  }

  if (block.type === "heading") {
    return (
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
        className="text-2xl md:text-3xl font-serif font-bold text-[#e8d5b5] mt-12 mb-6"
      >
        {block.body}
      </motion.h2>
    );
  }

  if (block.type === "quote") {
    return (
      <motion.blockquote
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
        className="border-l-2 border-[#c8a96e] pl-6 my-10"
      >
        <p className="text-xl md:text-2xl font-serif italic text-[#e8d5b5] leading-relaxed">
          &ldquo;{block.body}&rdquo;
        </p>
        {block.attribution && (
          <cite className="block mt-3 text-sm text-[#9a8e7f] not-italic">
            — {block.attribution}
          </cite>
        )}
      </motion.blockquote>
    );
  }

  if (block.type === "image") {
    return (
      <motion.figure
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay }}
        className="my-12 -mx-6 md:mx-0"
      >
        <div className="relative aspect-[16/10] rounded-none md:rounded-2xl overflow-hidden">
          <Image
            src={block.src}
            alt={block.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 800px"
          />
        </div>
        {block.caption && (
          <figcaption className="text-center text-[#9a8e7f]/60 text-sm mt-4 font-serif italic px-6 md:px-0">
            {block.caption}
          </figcaption>
        )}
      </motion.figure>
    );
  }

  if (block.type === "tip") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
        className="glass-warm rounded-xl p-6 my-10"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase text-[#c8a96e] block mb-2">
          ☘️ Drift Tip
        </span>
        <p className="text-[#e8d5b5] text-base leading-relaxed">
          {block.body}
        </p>
      </motion.div>
    );
  }

  if (block.type === "divider") {
    return (
      <div className="my-12">
        <div className="celtic-divider max-w-xs mx-auto" />
      </div>
    );
  }

  return null;
}

export default function StoryContent({ story }: { story: Story }) {
  const currentIndex = stories.findIndex((s) => s.slug === story.slug);
  const nextStory = stories[(currentIndex + 1) % stories.length];
  const prevStory =
    stories[(currentIndex - 1 + stories.length) % stories.length];

  return (
    <>
      {/* Hero */}
      <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <ParallaxImage
          src={story.heroImage}
          alt={story.title}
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
                <span className="text-2xl">{story.emoji}</span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#c8a96e]">
                  {story.category}
                </span>
                <span className="text-[#9a8e7f]/30">·</span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f]">
                  {story.location}, {story.county}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#f0ebe3] leading-[1.1] mb-4">
                {story.title}
              </h1>
              <p className="text-[#9a8e7f] font-serif italic text-lg">
                {story.subtitle}
              </p>
              <div className="flex items-center gap-4 mt-6 text-xs text-[#9a8e7f]/50 tracking-wider">
                <span>{story.date}</span>
                <span>·</span>
                <span>{story.readTime} read</span>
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
          {story.excerpt}
        </motion.p>

        <div className="w-16 h-px bg-gradient-to-r from-[#c8a96e] to-[#4A7C59] mb-12" />

        {/* Story blocks */}
        {story.content.map((block, i) => (
          <Block key={i} block={block} index={i} />
        ))}
      </article>

      {/* Navigation */}
      <section className="border-t border-[#e8d5b5]/5 py-16">
        <div className="max-w-3xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link
              href={`/stories/${prevStory.slug}`}
              className="group glass-warm rounded-xl p-6 transition-all duration-300 hover:border-[#c8a96e]/20"
            >
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f] block mb-2">
                ← Previous
              </span>
              <span className="font-serif text-lg text-[#e8d5b5] group-hover:text-[#c8a96e] transition-colors">
                {prevStory.title}
              </span>
            </Link>
            <Link
              href={`/stories/${nextStory.slug}`}
              className="group glass-warm rounded-xl p-6 text-right transition-all duration-300 hover:border-[#c8a96e]/20"
            >
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f] block mb-2">
                Next →
              </span>
              <span className="font-serif text-lg text-[#e8d5b5] group-hover:text-[#c8a96e] transition-colors">
                {nextStory.title}
              </span>
            </Link>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/stories"
              className="text-sm text-[#9a8e7f] hover:text-[#c8a96e] transition-colors"
            >
              ← All Stories
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

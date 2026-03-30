"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Section from "@/components/Section";
import TextReveal from "@/components/TextReveal";

interface ExploreItem {
  slug: string;
  title: string;
  thumbnail: string;
  category: string[];
  emoji: string;
  type: "post" | "location";
  href: string;
}

interface Category {
  slug: string;
  label: string;
  emoji: string;
}

function ExploreCard({ item, index }: { item: ExploreItem; index: number }) {
  return (
    <Link href={item.href}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{
          duration: 0.6,
          delay: index * 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={{ y: -8 }}
        className="relative group cursor-pointer overflow-hidden rounded-2xl aspect-video bg-[#14120f]"
      >
        <Image
          src={item.thumbnail}
          alt={item.title}
          fill
          className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a]/90 via-[#0d0c0a]/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

        {/* Type badge */}
        <div className="absolute top-3 right-3">
          <span className="text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 rounded-full glass-warm text-[#c8a96e]">
            {item.type === "location" ? "📍 Location" : "📝 Post"}
          </span>
        </div>

        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <motion.span
            initial={{ x: -10, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 + 0.3 }}
            className="text-[10px] tracking-[0.2em] uppercase text-[#c8a96e] font-medium mb-2 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
          >
            {item.emoji} {item.category.join(" · ")}
          </motion.span>
          <h3 className="text-[#f0ebe3] font-serif text-xl leading-tight translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75">
            {item.title}
          </h3>

          <div className="mt-3 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-150">
            <div className="w-8 h-8 rounded-full border border-[#e8d5b5]/20 flex items-center justify-center group-hover:border-[#c8a96e] transition-colors duration-300">
              <svg
                className="w-3 h-3 text-[#f0ebe3]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 17L17 7M17 7H7M17 7v10"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="absolute inset-0 rounded-2xl border border-[#c8a96e]/0 group-hover:border-[#c8a96e]/15 transition-all duration-500" />
      </motion.div>
    </Link>
  );
}

export default function ExploreContent({
  items,
  categories,
}: {
  items: ExploreItem[];
  categories: Category[];
}) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState<"all" | "post" | "location">(
    "all"
  );

  const filtered = items.filter((item) => {
    const matchesCategory =
      activeFilter === "all" || item.category.includes(activeFilter);
    const matchesType = typeFilter === "all" || item.type === typeFilter;
    return matchesCategory && matchesType;
  });

  return (
    <>
      <div className="pt-32 pb-4 px-6 lg:px-10 max-w-7xl mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-[10px] tracking-[0.3em] uppercase text-[#c8a96e] block mb-4"
        >
          Explore
        </motion.span>
        <TextReveal
          tag="h1"
          className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-[1.05]"
        >
          Discover Ireland
        </TextReveal>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-[#9a8e7f] text-lg max-w-xl mt-4 font-serif italic"
        >
          Browse all posts and locations in one place. Filter by what calls to
          you.
        </motion.p>
      </div>

      {/* Type filter */}
      <div className="px-6 lg:px-10 max-w-7xl mx-auto mt-10 mb-4">
        <div className="flex gap-2">
          {(
            [
              { key: "all", label: "Everything" },
              { key: "post", label: "📝 Posts" },
              { key: "location", label: "📍 Locations" },
            ] as const
          ).map((t) => (
            <button
              key={t.key}
              onClick={() => setTypeFilter(t.key)}
              className={`px-5 py-2 text-[11px] tracking-[0.15em] uppercase rounded-full border transition-all duration-500 ${
                typeFilter === t.key
                  ? "bg-[#e8d5b5] border-[#e8d5b5] text-[#0d0c0a]"
                  : "border-[#e8d5b5]/10 text-[#9a8e7f] hover:border-[#e8d5b5]/30 hover:text-[#e8d5b5]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category filter */}
      <div className="px-6 lg:px-10 max-w-7xl mx-auto mb-6">
        <div className="flex gap-2 flex-wrap">
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            onClick={() => setActiveFilter("all")}
            className={`px-6 py-2.5 text-[12px] tracking-[0.15em] uppercase rounded-full border transition-all duration-500 ${
              activeFilter === "all"
                ? "bg-[#c8a96e] border-[#c8a96e] text-[#0d0c0a]"
                : "border-[#e8d5b5]/10 text-[#9a8e7f] hover:border-[#c8a96e]/50 hover:text-[#e8d5b5]"
            }`}
          >
            All
          </motion.button>
          {categories.map((cat, i) => (
            <motion.button
              key={cat.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + (i + 1) * 0.05 }}
              onClick={() => setActiveFilter(cat.slug)}
              className={`px-6 py-2.5 text-[12px] tracking-[0.15em] uppercase rounded-full border transition-all duration-500 ${
                activeFilter === cat.slug
                  ? "bg-[#c8a96e] border-[#c8a96e] text-[#0d0c0a]"
                  : "border-[#e8d5b5]/10 text-[#9a8e7f] hover:border-[#c8a96e]/50 hover:text-[#e8d5b5]"
              }`}
            >
              {cat.emoji} {cat.label}
            </motion.button>
          ))}
        </div>

        <motion.p
          key={`${activeFilter}-${typeFilter}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[#9a8e7f]/50 text-xs tracking-wider mt-4"
        >
          {filtered.length} {filtered.length === 1 ? "result" : "results"}{" "}
          found
        </motion.p>
      </div>

      {/* Grid */}
      <Section className="!pt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeFilter}-${typeFilter}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((item, i) => (
              <ExploreCard
                key={item.slug + activeFilter + typeFilter}
                item={item}
                index={i}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-[#9a8e7f] font-serif italic text-lg">
              Nothing here yet. More adventures brewing. ☘️
            </p>
          </div>
        )}
      </Section>
    </>
  );
}

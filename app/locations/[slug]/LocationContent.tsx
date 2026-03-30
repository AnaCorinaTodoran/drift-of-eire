"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Location } from "@/lib/locations-data";
import { getCountyBySlug } from "@/lib/counties";
import ParallaxImage from "@/components/ParallaxImage";
import MDXContent from "@/components/mdx/MDXContent";

function FairyRating({ rating }: { rating: number }) {
  return (
    <span className="inline-flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={i < rating ? "opacity-100" : "opacity-20"}>
          🧚
        </span>
      ))}
    </span>
  );
}

export default function LocationContent({
  location,
}: {
  location: Location;
}) {
  const countyInfo = getCountyBySlug(location.county);
  const countyLabel = countyInfo ? countyInfo.label : location.county;

  return (
    <>
      {/* Hero */}
      <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <ParallaxImage
          src={location.heroImage}
          alt={location.name}
          speed={0.3}
          overlay
          priority
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a] via-[#0d0c0a]/20 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-4xl mx-auto px-6 lg:px-10 pb-16 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{location.emoji}</span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#c8a96e]">
                  {location.tag}
                </span>
                <span className="text-[#9a8e7f]/30">·</span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f]">
                  {countyLabel}
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-[#f0ebe3] leading-[1.05] mb-3">
                {location.name}
              </h1>
              <p className="text-[#9a8e7f] font-serif italic text-lg">
                {location.shortDescription}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 lg:px-10 py-16 md:py-24">
        {/* Info cards strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          <div className="glass-warm rounded-xl p-4 text-center">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f] block mb-1">
              Fairy Rating
            </span>
            <FairyRating rating={location.fairyRating} />
          </div>
          <div className="glass-warm rounded-xl p-4 text-center">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f] block mb-1">
              Sheep Density
            </span>
            <span className="text-sm text-[#e8d5b5]">
              🐑 {location.sheepDensity}
            </span>
          </div>
          <div className="glass-warm rounded-xl p-4 text-center">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f] block mb-1">
              Best Time
            </span>
            <span className="text-sm text-[#e8d5b5]">
              ⏰ {location.bestTime.split(".")[0]}
            </span>
          </div>
          <div className="glass-warm rounded-xl p-4 text-center">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f] block mb-1">
              Nearest Pub
            </span>
            <span className="text-sm text-[#e8d5b5]">
              🍺 {location.nearestPub.split(" — ")[0]}
            </span>
          </div>
        </motion.div>

        {/* MDX body content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <MDXContent code={location.content} />

          <div className="celtic-divider max-w-xs mx-auto my-12" />

          {/* Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-serif font-bold text-[#e8d5b5] mb-3">
                📍 Coordinates
              </h3>
              <p className="text-[#9a8e7f] text-sm">{location.coordinates}</p>
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-[#e8d5b5] mb-3">
                🍺 Nearest Pub
              </h3>
              <p className="text-[#9a8e7f] text-sm">{location.nearestPub}</p>
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-[#e8d5b5] mb-3">
                🐑 Sheep Report
              </h3>
              <p className="text-[#9a8e7f] text-sm">{location.sheepDensity}</p>
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-[#e8d5b5] mb-3">
                🕐 Best Time to Visit
              </h3>
              <p className="text-[#9a8e7f] text-sm">{location.bestTime}</p>
            </div>
          </div>
        </motion.div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-warm rounded-2xl p-8 mb-16"
        >
          <h3 className="text-xl font-serif font-bold text-[#e8d5b5] mb-6">
            ☘️ Drift Tips
          </h3>
          <div className="space-y-4">
            {location.tips.map((tip, i) => (
              <div key={i} className="flex gap-3">
                <span className="text-[#c8a96e] mt-0.5">✦</span>
                <p className="text-[#9a8e7f] text-base leading-relaxed">
                  {tip}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-serif font-bold text-[#e8d5b5] mb-6">
            📸 Gallery
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {location.gallery.map((img, i) => (
              <div
                key={i}
                className="relative aspect-[4/3] rounded-xl overflow-hidden group"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Back link */}
      <section className="border-t border-[#e8d5b5]/5 py-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Link
            href="/locations"
            className="text-sm text-[#9a8e7f] hover:text-[#c8a96e] transition-colors"
          >
            ← All Locations
          </Link>
        </div>
      </section>
    </>
  );
}

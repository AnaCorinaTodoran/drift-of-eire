"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import TextReveal from "@/components/TextReveal";
import Section from "@/components/Section";
import ParallaxImage from "@/components/ParallaxImage";

interface LocationItem {
  slug: string;
  name: string;
  county: string;
  thumbnail: string;
  heroImage: string;
  tag: string;
  emoji: string;
  shortDescription: string;
  fairyRating: number;
}

function FairyDots({ rating }: { rating: number }) {
  return (
    <span className="inline-flex gap-0.5 text-xs">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={i < rating ? "opacity-100" : "opacity-20"}>
          🧚
        </span>
      ))}
    </span>
  );
}

export default function LocationsContent({
  locations,
}: {
  locations: LocationItem[];
}) {
  const featured = locations[0];

  return (
    <>
      {/* Header */}
      <div className="pt-32 pb-4 px-6 lg:px-10 max-w-7xl mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[10px] tracking-[0.3em] uppercase text-[#c8a96e] block mb-4"
        >
          Locations
        </motion.span>
        <TextReveal
          tag="h1"
          className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-[1.05]"
        >
          Places With Stories
        </TextReveal>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-[#9a8e7f] text-lg max-w-xl mt-4 font-serif italic"
        >
          Every stone, every wave, every sheep-blocked road has a tale.
          These are the places I keep going back to.
        </motion.p>
      </div>

      {/* Featured location — full-width parallax */}
      {featured && (
        <section className="mt-16 mb-8">
          <Link href={`/locations/${featured.slug}`} className="block">
            <div className="relative h-[50vh] md:h-[60vh] overflow-hidden group">
              <ParallaxImage
                src={featured.heroImage}
                alt={featured.name}
                speed={0.4}
                overlay
                className="w-full h-full"
              />
              <div className="absolute inset-0 flex items-end">
                <div className="px-6 lg:px-10 max-w-7xl mx-auto w-full pb-12">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                  >
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#c8a96e] block mb-2">
                      ✦ Featured Location
                    </span>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#f0ebe3] mb-2 group-hover:text-[#e8d5b5] transition-colors">
                      {featured.name}
                    </h2>
                    <p className="text-[#e8d5b5]/70 text-sm max-w-md font-serif italic">
                      {featured.shortDescription}
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Locations — alternating editorial layout */}
      <Section>
        <div className="space-y-28">
          {locations.map((location, i) => (
            <motion.article
              key={location.slug}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
            >
              {/* Image */}
              <div className={`relative ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <Link href={`/locations/${location.slug}`}>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden group">
                    <Image
                      src={location.thumbnail}
                      alt={location.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </Link>
                {/* Tag badge */}
                <div className="absolute top-4 left-4 glass-warm rounded-full px-4 py-1.5">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#c8a96e]">
                    {location.emoji} {location.tag}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f] block mb-2">
                  {location.county}
                </span>
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-[#f0ebe3] mb-3">
                  {location.name}
                </h3>
                <FairyDots rating={location.fairyRating} />
                <div className="w-12 h-px bg-gradient-to-r from-[#c8a96e] to-[#4A7C59] my-4" />
                <p className="text-[#9a8e7f] text-base leading-relaxed mb-6">
                  {location.shortDescription}
                </p>
                <Link
                  href={`/locations/${location.slug}`}
                  className="inline-flex items-center gap-2 text-sm text-[#c8a96e] group"
                >
                  Explore this place
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>
    </>
  );
}

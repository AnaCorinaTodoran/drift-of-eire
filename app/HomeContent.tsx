"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import TextReveal from "@/components/TextReveal";
import CountUp from "@/components/CountUp";
import MagneticButton from "@/components/MagneticButton";
import { getCategoryBySlug } from "@/lib/categories";
import Marquee from "@/components/Marquee";

type FeaturedPost = {
  slug: string;
  title: string;
  thumbnail: string;
  category: string[];
  emoji: string;
};

type RecentDrift = {
  slug: string;
  title: string;
  image: string;
  type: "post" | "location";
};

export default function HomeContent({
  featured,
  recentDrifts,
  postCount,
  locationCount,
}: {
  featured: FeaturedPost[];
  recentDrifts: RecentDrift[];
  postCount: number;
  locationCount: number;
}) {
  const statsRef = useRef(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: statsRef,
    offset: ["start end", "end start"],
  });
  const statsY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <>
      {/* Hero */}
      <Hero
        title="Drift of Éire"
        subtitle="Drifting through Ireland, one quiet moment at a time"
      />

      <div className="border-b border-[#e8d5b5]/5 py-6 overflow-hidden">
        <Marquee
          items={[
            "🍀 Dublin",
            "🌊 Cliffs of Moher",
            "🎵 Galway",
            "🐑 Dingle",
            "🧚 Connemara",
            "☘️ Wicklow",
            "🍺 Cork",
            "🌿 Ring of Kerry",
            "✦ Giant's Causeway",
            "🫧 Killarney",
          ]}
          className="text-[#9a8e7f]/30 text-sm tracking-[0.2em] uppercase font-light"
        />
      </div>

      {/* Recent Drifts — Draggable horizontal scroll */}
      <section className="py-12 overflow-hidden">
        <div className="px-6 lg:px-10 max-w-7xl mx-auto mb-8 flex items-center gap-4">
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#c8a96e]">
            Recent drifts
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#c8a96e]/20 to-transparent" />
          <span className="text-[10px] tracking-wider text-[#9a8e7f]/40 hidden md:block">
            Drag to explore →
          </span>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-5 px-6 lg:px-10 overflow-x-auto hide-scrollbar scroll-smooth snap-x snap-mandatory md:snap-none"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {recentDrifts.map((drift, i) => (
            <Link
              key={`${drift.type}-${drift.slug}`}
              href={drift.slug}
              className="relative w-[280px] md:w-[400px] h-[200px] md:h-[260px] rounded-xl overflow-hidden flex-shrink-0 group snap-start"
              draggable={false}
            >
              <Image
                src={drift.image}
                alt={drift.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="400px"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a]/80 via-[#0d0c0a]/20 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5">
                <span className="text-[9px] tracking-[0.2em] uppercase text-[#c8a96e] mb-1 block">
                  {drift.type === "location" ? "📍 Location" : "📝 Post"}
                </span>
                <span className="text-sm font-serif text-[#f0ebe3] leading-tight block">
                  {drift.title}
                </span>
              </div>
              <div className="absolute inset-0 rounded-xl border border-[#c8a96e]/0 group-hover:border-[#c8a96e]/20 transition-all duration-500" />
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Posts — Bento grid with links */}
      <Section>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#c8a96e] block mb-3">
              Featured
            </span>
            <TextReveal
              tag="h2"
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-[1.1]"
            >
              Quiet Moments, Loud Feelings
            </TextReveal>
          </div>
          <Link
            href="/posts"
            className="text-sm text-[#9a8e7f] hover:text-[#c8a96e] transition-colors duration-300 flex items-center gap-2 group"
          >
            View all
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

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Hero card — large */}
          {featured[0] && (
            <Link
              href={`/posts/${featured[0].slug}`}
              className="lg:col-span-2 lg:row-span-2 block"
            >
              <FeaturedCard post={featured[0]} index={0} large />
            </Link>
          )}
          {/* Small cards */}
          {featured.slice(1, 3).map((post, i) => (
            <Link key={post.slug} href={`/posts/${post.slug}`} className="block">
              <FeaturedCard post={post} index={i + 1} />
            </Link>
          ))}
          {featured.slice(3, 6).map((post, i) => (
            <Link key={post.slug} href={`/posts/${post.slug}`} className="block">
              <FeaturedCard post={post} index={i + 3} />
            </Link>
          ))}
        </div>
      </Section>

      {/* Irish wisdom strip */}
      <section className="py-6 overflow-hidden">
        <div className="celtic-divider max-w-4xl mx-auto" />
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center font-serif italic text-[#9a8e7f] text-lg mt-8 px-6"
        >
          &ldquo;The fairies don&apos;t live in the stories — they live in the
          spaces between the rain.&rdquo;
        </motion.p>
      </section>

      {/* Stats strip */}
      <section
        ref={statsRef}
        className="border-y border-[#e8d5b5]/5 py-16 overflow-hidden bg-[#14120f]/50"
      >
        <motion.div
          style={{ y: statsY }}
          className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: 32, suffix: "", label: "Counties Explored", icon: "🍀" },
            {
              value: postCount,
              suffix: "",
              label: "Posts Written",
              icon: "📝",
            },
            {
              value: locationCount,
              suffix: "",
              label: "Locations Mapped",
              icon: "📍",
            },
            {
              value: 263,
              suffix: "",
              label: "Pints of Guinness",
              icon: "🍺",
            },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <span className="text-2xl mb-2 block">{stat.icon}</span>
              <CountUp
                end={stat.value}
                suffix={stat.suffix}
                className="text-3xl md:text-4xl font-serif font-bold text-gradient-warm"
              />
              <p className="text-[#9a8e7f] text-xs tracking-[0.15em] uppercase mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* About preview */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=800&h=1000&fit=crop"
                alt="Misty Irish valley"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a]/60 to-transparent" />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-6 right-4 md:-right-6 glass-warm rounded-xl p-5 max-w-[220px]"
            >
              <span className="text-lg mb-1 block">🧚</span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#c8a96e] block mb-1">
                Local wisdom
              </span>
              <span className="text-sm font-serif italic text-[#e8d5b5]">
                &ldquo;Never cut a fairy tree&rdquo;
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.9,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#c8a96e] block mb-4">
              The Story
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold leading-tight mb-6">
              Part wanderer.
              <br />
              <span className="text-[#9a8e7f]">Part storyteller.</span>
              <br />
              <span className="text-[#c8a96e] text-2xl md:text-3xl">
                Mostly lost.
              </span>
            </h2>
            <p className="text-[#9a8e7f] text-base leading-relaxed mb-4">
              Started with a camera and a rental car. Ended up falling for a
              country where the sheep have right of way, the pubs feel like
              living rooms, and the rain is just the sky giving you a hug.
            </p>
            <p className="text-[#9a8e7f] text-base leading-relaxed mb-8">
              Every video is a love letter to the Ireland that doesn&apos;t make
              it into the guidebooks — the Ireland of back roads, quiet coves,
              fairy forts, and that perfect golden hour that lasts three hours
              because the sun can&apos;t bear to leave either.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-3 text-sm text-[#e8d5b5] group"
            >
              <span className="tracking-wider">Read the full story</span>
              <span className="w-8 h-px bg-[#c8a96e] transition-all duration-500 group-hover:w-12" />
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* Pub wisdom */}
      <Section className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-warm rounded-2xl p-10 md:p-16 max-w-3xl mx-auto relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full bg-[#c8a96e]/[0.05] blur-[80px]" />
          <div className="relative">
            <span className="text-3xl mb-4 block">🍺</span>
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#e8d5b5] mb-4">
              Pub Rules of the Drift
            </h3>
            <div className="space-y-3 text-[#9a8e7f] text-sm max-w-md mx-auto text-left">
              <p>✦ Always wait for the Guinness to settle. Always.</p>
              <p>✦ If someone starts singing, you stop talking.</p>
              <p>✦ The sheep were here first. Respect the sheep.</p>
              <p>✦ A rainy day is just moody lighting for free.</p>
              <p>
                ✦ There&apos;s no such thing as bad weather, only soft days.
              </p>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* CTA */}
      <Section className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,169,110,0.06)_0%,transparent_60%)]" />
          <div className="relative">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#c8a96e] block mb-4">
              Join the drift
            </span>
            <TextReveal
              tag="h2"
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6"
            >
              Follow the Journey
            </TextReveal>
            <p className="text-[#9a8e7f] mb-12 max-w-md mx-auto text-base font-serif italic">
              New cinematic moments every week. Fairy sightings not guaranteed,
              but Guinness is.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              {[
                { name: "TikTok", href: "https://tiktok.com" },
                { name: "Instagram", href: "https://instagram.com" },
                { name: "YouTube", href: "https://youtube.com" },
              ].map((social) => (
                <MagneticButton
                  key={social.name}
                  href={social.href}
                  target="_blank"
                >
                  {social.name}
                </MagneticButton>
              ))}
            </div>
          </div>
        </motion.div>
      </Section>
    </>
  );
}

/* Featured card component */
function FeaturedCard({
  post,
  index,
  large = false,
}: {
  post: FeaturedPost;
  index: number;
  large?: boolean;
}) {
  const catLabels = post.category
    .map((c) => {
      const info = getCategoryBySlug(c);
      return info ? `${info.emoji} ${info.label}` : c;
    })
    .join(" · ");

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8 }}
      className={`relative group cursor-pointer overflow-hidden rounded-2xl ${
        large ? "aspect-[4/3] md:aspect-auto md:h-full min-h-[300px]" : "aspect-video"
      } bg-[#14120f]`}
    >
      <Image
        src={post.thumbnail}
        alt={post.title}
        fill
        className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
        sizes={
          large
            ? "(max-width: 768px) 100vw, 66vw"
            : "(max-width: 768px) 100vw, 33vw"
        }
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a]/90 via-[#0d0c0a]/20 to-transparent opacity-90 md:opacity-60 md:group-hover:opacity-90 transition-opacity duration-500" />
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <span className="text-[10px] tracking-[0.2em] uppercase text-[#c8a96e] font-medium mb-2 translate-y-0 md:translate-y-2 md:group-hover:translate-y-0 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-500">
          {catLabels}
        </span>
        <h3
          className={`text-[#f0ebe3] font-serif leading-tight translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-500 delay-75 ${
            large ? "text-2xl md:text-3xl" : "text-xl"
          }`}
        >
          {post.emoji} {post.title}
        </h3>
        <div className="mt-3 translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-500 delay-150">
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
  );
}

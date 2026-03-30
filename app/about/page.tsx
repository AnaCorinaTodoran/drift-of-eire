"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import TextReveal from "@/components/TextReveal";
import Section from "@/components/Section";
import CountUp from "@/components/CountUp";

export default function AboutPage() {
  return (
    <>
      {/* Hero section with split layout */}
      <section className="min-h-screen flex items-center pt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#c8a96e] block mb-6">
                About the drift
              </span>
              <TextReveal
                tag="h1"
                className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-[1.05] mb-4"
              >
                Not a Guide
              </TextReveal>
              <TextReveal
                tag="h1"
                delay={0.3}
                className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-[1.05] mb-4 text-[#9a8e7f]"
              >
                Not a Tourist
              </TextReveal>
              <TextReveal
                tag="h1"
                delay={0.5}
                className="text-3xl md:text-4xl font-serif font-bold leading-[1.05] mb-8 text-[#c8a96e]"
              >
                Just a bit lost, honestly
              </TextReveal>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <div className="w-16 h-px bg-gradient-to-r from-[#c8a96e] to-[#4A7C59] mb-8" />
                <p className="text-[#9a8e7f] text-lg leading-relaxed mb-6">
                  Drifting through Ireland, capturing quiet moments that most
                  people miss — because they were too busy checking Google Maps
                  and I was too busy being lost.
                </p>
                <p className="text-[#9a8e7f]/70 text-base leading-relaxed">
                  The good news? Getting lost in Ireland is the best thing that
                  can happen to you. You end up in places with no phone signal,
                  three sheep staring at you, and the most beautiful sunset
                  you&apos;ve ever seen.
                </p>
              </motion.div>
            </motion.div>

            {/* Image collage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=800&h=1000&fit=crop"
                  alt="Misty Irish valley"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a]/70 to-transparent" />
              </div>

              {/* Overlapping small image */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute -bottom-8 -left-8 w-48 h-64 rounded-xl overflow-hidden border-4 border-[#0d0c0a] shadow-2xl hidden lg:block"
              >
                <Image
                  src="https://images.unsplash.com/photo-1565260234887-c3a10e151b3a?w=400&h=500&fit=crop"
                  alt="Dublin pub glow"
                  fill
                  className="object-cover"
                  sizes="200px"
                />
              </motion.div>

              {/* Floating fairy card */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="absolute -top-4 -right-4 glass-warm rounded-xl p-4 hidden lg:block"
              >
                <span className="text-2xl block mb-1">🧚</span>
                <span className="text-[10px] tracking-wider uppercase text-[#c8a96e]">
                  Fairy approved
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <Section>
        <div className="max-w-3xl mx-auto text-center">
          <div className="celtic-divider mb-10" />
          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-2xl md:text-3xl lg:text-4xl font-serif text-[#e8d5b5] leading-relaxed italic"
          >
            &ldquo;Ireland is a place where the rain is warm, the pints are
            cold, the sheep are philosophical, and the fairies will ruin your
            life if you cut their tree.&rdquo;
          </motion.blockquote>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-[#9a8e7f] text-sm mt-6"
          >
            — A local in a pub, probably
          </motion.p>
        </div>
      </Section>

      {/* Timeline */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {[
            {
              year: "2023",
              title: "The First Pint",
              emoji: "🍺",
              text: "Arrived in Dublin with a camera and zero plans. The barman at the first pub said 'you'll be grand' and honestly that's been the mission statement ever since.",
            },
            {
              year: "2024",
              title: "Going West",
              emoji: "🐑",
              text: "Discovered that the Wild Atlantic Way is 2,500km of the most beautiful road you'll ever be stuck behind a sheep on. Connemara changed everything. The sheep changed my schedule.",
            },
            {
              year: "2025–26",
              title: "The Fairy Years",
              emoji: "🧚",
              text: "Started documenting fairy forts, holy wells, and haunted ruins. Two million views later — turns out people love a good bit of Irish magic with their morning coffee.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative glass-warm rounded-2xl p-8"
            >
              <span className="text-3xl mb-3 block">{item.emoji}</span>
              <span className="text-3xl font-serif font-bold text-gradient-warm opacity-60 block mb-2">
                {item.year}
              </span>
              <h3 className="text-xl font-serif font-bold text-[#f0ebe3] mb-3">
                {item.title}
              </h3>
              <p className="text-[#9a8e7f] text-sm leading-relaxed">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Stats */}
      <section className="border-y border-[#e8d5b5]/5 py-16 bg-[#14120f]/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: 32, suffix: "", label: "Counties", icon: "🍀" },
            { value: 150, suffix: "+", label: "Videos", icon: "🎬" },
            { value: 847, suffix: "", label: "Sheep Met", icon: "🐑" },
            { value: 365, suffix: "+", label: "Days Drifting", icon: "☘️" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <span className="text-2xl mb-2 block">{stat.icon}</span>
              <CountUp
                end={stat.value}
                suffix={stat.suffix}
                className="text-3xl font-serif font-bold text-gradient-warm"
              />
              <p className="text-[#9a8e7f] text-xs tracking-[0.15em] uppercase mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Connect */}
      <Section className="text-center">
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#c8a96e] block mb-4">
          Connect
        </span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
          Find Me Elsewhere
        </h2>
        <p className="text-[#9a8e7f] font-serif italic mb-8 text-sm">
          Usually somewhere between a pub and a cliff edge
        </p>
        <div className="flex items-center justify-center gap-6 flex-wrap">
          {[
            { name: "TikTok", href: "https://tiktok.com" },
            { name: "Instagram", href: "https://instagram.com" },
            { name: "YouTube", href: "https://youtube.com" },
          ].map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-full border border-[#e8d5b5]/10 text-sm tracking-widest uppercase text-[#9a8e7f] hover:border-[#c8a96e] hover:text-[#c8a96e] transition-all duration-500"
            >
              {social.name}
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}

"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface HeroProps {
  title: string;
  subtitle: string;
  videoSrc?: string;
}

export default function Hero({ title, subtitle, videoSrc }: HeroProps) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      ref={containerRef}
      className="relative h-[100dvh] w-full overflow-hidden flex items-center justify-center"
    >
      {/* Background video / gradient with parallax */}
      <motion.div style={{ scale }} className="absolute inset-0">
        {videoSrc ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : (
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0d0c0a] via-[#1a1612] to-[#0d0c0a]" />
            {/* Warm ambient orbs — like fairy lights in mist */}
            <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full bg-[#4A7C59]/[0.04] blur-[120px] animate-pulse" />
            <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-[#c8a96e]/[0.03] blur-[100px] animate-pulse [animation-delay:1.5s]" />
            <div className="absolute top-1/2 left-1/5 w-[300px] h-[300px] rounded-full bg-[#c8a96e]/[0.02] blur-[80px] animate-pulse [animation-delay:3s]" />
          </div>
        )}
      </motion.div>

      {/* Warm gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0c0a]/50 via-transparent to-[#0d0c0a]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0d0c0a_70%)] opacity-50" />

      {/* Firefly particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#c8a96e] animate-firefly"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 3) * 20}%`,
              animationDelay: `${i * 1.2}s`,
              animationDuration: `${5 + i}s`,
            }}
          />
        ))}
      </div>

      {/* Content with parallax */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
      >
        {/* Decorative Celtic-ish element */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.3 }}
          className="mb-6 text-[#c8a96e]/40 text-2xl tracking-[0.5em]"
        >
          ✦
        </motion.div>

        {/* Title */}
        <div className="overflow-hidden mb-6">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold tracking-tight leading-[0.9]"
          >
            <span className="text-[#f0ebe3]">Drift of </span>
            <span className="text-gradient">Éire</span>
          </motion.h1>
        </div>

        <div className="overflow-hidden">
          <motion.p
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-base md:text-lg text-[#9a8e7f] max-w-lg mx-auto tracking-wide leading-relaxed font-serif italic"
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Scroll CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-16 flex flex-col items-center gap-3"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#9a8e7f]">
            Begin the drift
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-[#c8a96e] to-transparent"
          />
        </motion.div>
      </motion.div>

      {/* Bottom edge fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0d0c0a] to-transparent" />
    </section>
  );
}

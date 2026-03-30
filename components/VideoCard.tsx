"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface VideoCardProps {
  title: string;
  thumbnail: string;
  category?: string;
  index?: number;
  aspect?: "video" | "portrait" | "square";
}

export default function VideoCard({
  title,
  thumbnail,
  category,
  index = 0,
  aspect = "video",
}: VideoCardProps) {
  const aspectClasses = {
    video: "aspect-video",
    portrait: "aspect-[3/4]",
    square: "aspect-square",
  };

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
      className={`relative group cursor-pointer overflow-hidden rounded-2xl ${aspectClasses[aspect]} bg-[#14120f]`}
    >
      <Image
        src={thumbnail}
        alt={title}
        fill
        className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />

      {/* Warm gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a]/90 via-[#0d0c0a]/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        {category && (
          <motion.span
            initial={{ x: -10, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 + 0.3 }}
            className="text-[10px] tracking-[0.2em] uppercase text-[#c8a96e] font-medium mb-2 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
          >
            {category}
          </motion.span>
        )}
        <h3 className="text-[#f0ebe3] font-serif text-xl leading-tight translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75">
          {title}
        </h3>

        {/* Arrow icon */}
        <div className="mt-3 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-150">
          <div className="w-8 h-8 rounded-full border border-[#e8d5b5]/20 flex items-center justify-center group-hover:border-[#c8a96e] transition-colors duration-300">
            <svg className="w-3 h-3 text-[#f0ebe3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </div>
        </div>
      </div>

      {/* Border glow on hover — warm */}
      <div className="absolute inset-0 rounded-2xl border border-[#c8a96e]/0 group-hover:border-[#c8a96e]/15 transition-all duration-500" />
    </motion.div>
  );
}

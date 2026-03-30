"use client";

import { motion } from "framer-motion";

export default function Quote({
  children,
  attribution,
}: {
  children: React.ReactNode;
  attribution?: string;
}) {
  return (
    <motion.blockquote
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="border-l-2 border-[#c8a96e] pl-6 my-10"
    >
      <span className="block text-xl md:text-2xl font-serif italic text-[#e8d5b5] leading-relaxed">
        &ldquo;{children}&rdquo;
      </span>
      {attribution && (
        <cite className="block mt-3 text-sm text-[#9a8e7f] not-italic">
          — {attribution}
        </cite>
      )}
    </motion.blockquote>
  );
}

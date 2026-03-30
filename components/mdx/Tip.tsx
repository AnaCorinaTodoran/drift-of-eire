"use client";

import { motion } from "framer-motion";

export default function Tip({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass-warm rounded-xl p-6 my-10"
    >
      <span className="text-[10px] tracking-[0.2em] uppercase text-[#c8a96e] block mb-2">
        ☘️ Drift Tip
      </span>
      <div className="text-[#e8d5b5] text-base leading-relaxed">{children}</div>
    </motion.div>
  );
}

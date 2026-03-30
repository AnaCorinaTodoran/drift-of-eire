"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  fullWidth?: boolean;
}

export default function Section({
  children,
  className = "",
  id,
  fullWidth = false,
}: SectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`py-24 md:py-32 ${fullWidth ? "" : "px-6 lg:px-10 max-w-7xl mx-auto"} ${className}`}
    >
      {children}
    </motion.section>
  );
}

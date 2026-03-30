"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface HorizontalScrollProps {
  children: React.ReactNode;
  speed?: number;
}

export default function HorizontalScroll({ children, speed = 1 }: HorizontalScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -300 * speed]);

  return (
    <div ref={containerRef} className="overflow-hidden py-8">
      <motion.div style={{ x }} className="flex gap-6 w-max">
        {children}
      </motion.div>
    </div>
  );
}

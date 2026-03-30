"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ImageBlock({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="my-12 -mx-6 md:mx-0"
    >
      <div className="relative aspect-[16/10] rounded-none md:rounded-2xl overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 800px"
        />
      </div>
      {caption && (
        <figcaption className="text-center text-[#9a8e7f]/60 text-sm mt-4 font-serif italic px-6 md:px-0">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}

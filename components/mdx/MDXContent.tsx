"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import * as runtime from "react/jsx-runtime";
import Quote from "./Quote";
import ImageBlock from "./ImageBlock";
import Tip from "./Tip";
import CelticDivider from "./CelticDivider";

function AnimatedParagraph({ children, ...rest }: { children?: React.ReactNode; [key: string]: unknown }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-[#9a8e7f] text-lg leading-[1.85] mb-8"
    >
      {children}
    </motion.p>
  );
}

function AnimatedHeading({ children, ...rest }: { children?: React.ReactNode; [key: string]: unknown }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-2xl md:text-3xl font-serif font-bold text-[#e8d5b5] mt-12 mb-6"
    >
      {children}
    </motion.h2>
  );
}

const mdxComponents = {
  p: AnimatedParagraph,
  h2: AnimatedHeading,
  Quote,
  ImageBlock,
  Tip,
  CelticDivider,
};

function useMDXComponent(code: string) {
  return useMemo(() => {
    const fn = new Function(code);
    return fn({ ...runtime }).default;
  }, [code]);
}

export default function MDXContent({ code }: { code: string }) {
  const Component = useMDXComponent(code);
  return <Component components={mdxComponents} />;
}

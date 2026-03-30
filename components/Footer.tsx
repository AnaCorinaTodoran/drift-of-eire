"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Marquee from "./Marquee";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <footer ref={ref} className="relative border-t border-[#e8d5b5]/5 bg-[#0d0c0a]">
      {/* Marquee ticker */}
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

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8"
        >
          {/* Brand */}
          <div className="md:col-span-5">
            <h3 className="text-3xl font-serif font-bold tracking-wider mb-4">
              <span className="text-[#f0ebe3]">Drift of </span>
              <span className="text-gradient">Éire</span>
            </h3>
            <p className="text-[#9a8e7f] text-sm leading-relaxed max-w-sm mb-4">
              Drifting through Ireland, one quiet moment at a time. Cinematic
              stories from the emerald isle — where the sheep are wise, the
              pubs are warm, and the fairies are watching.
            </p>
            <p className="text-[#9a8e7f]/40 text-xs font-serif italic mb-6">
              &ldquo;You&apos;ll be grand&rdquo; — Everyone in Ireland, always
            </p>
            <div className="flex gap-4">
              {[
                { name: "Tk", label: "TikTok", href: "https://tiktok.com" },
                { name: "Ig", label: "Instagram", href: "https://instagram.com" },
                { name: "Yt", label: "YouTube", href: "https://youtube.com" },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full border border-[#e8d5b5]/10 flex items-center justify-center text-[11px] tracking-wider text-[#9a8e7f] hover:border-[#c8a96e] hover:text-[#c8a96e] transition-all duration-300"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          <div className="md:col-span-3 md:col-start-7">
            <h4 className="text-[11px] tracking-[0.2em] uppercase text-[#9a8e7f] mb-5">
              Navigate
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "Home", href: "/" },
                { label: "Explore", href: "/explore" },
                { label: "Locations", href: "/locations" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm text-[#9a8e7f]/60 hover:text-[#e8d5b5] transition-colors duration-300 w-fit"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4">
            <h4 className="text-[11px] tracking-[0.2em] uppercase text-[#9a8e7f] mb-5">
              Stay Updated
            </h4>
            <p className="text-sm text-[#9a8e7f]/60 mb-4">
              New drifts, fairy sightings, and the occasional sheep update.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-white/[0.03] border border-[#e8d5b5]/10 rounded-full px-5 py-2.5 text-sm text-[#f0ebe3] placeholder-[#9a8e7f]/30 focus:outline-none focus:border-[#c8a96e] transition-colors duration-300"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#c8a96e] text-[#0d0c0a] text-sm rounded-full hover:bg-[#e8d5b5] transition-colors duration-300 font-medium"
              >
                Join
              </button>
            </form>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div
          className="mt-16 pt-8 border-t border-[#e8d5b5]/5 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <p className="text-[#9a8e7f]/30 text-xs tracking-wide">
            &copy; {new Date().getFullYear()} Drift of Éire. Made with ☘️ in Dublin.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#9a8e7f]/30 text-xs tracking-wide hover:text-[#9a8e7f] transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

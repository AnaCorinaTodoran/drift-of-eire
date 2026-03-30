"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/posts", label: "Posts" },
  { href: "/locations", label: "Locations" },
  { href: "/counties", label: "Counties" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? "glass shadow-2xl shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div
          className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between"
          style={{ paddingTop: "max(1rem, env(safe-area-inset-top))" }}
        >
          {/* Logo */}
          <Link href="/" className="relative group">
            <span className="text-xl font-bold tracking-wider font-serif">
              <span className="text-[#f0ebe3] transition-colors duration-300 group-hover:text-[#9a8e7f]">
                Drift of{" "}
              </span>
              <span className="text-gradient">Éire</span>
            </span>
            <motion.span
              className="absolute -bottom-1 left-0 h-px bg-[#c8a96e]"
              initial={{ width: 0 }}
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.3 }}
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-[13px] tracking-[0.15em] uppercase transition-colors duration-300 group"
              >
                <span
                  className={
                    pathname === link.href
                      ? "text-[#e8d5b5]"
                      : "text-[#9a8e7f] group-hover:text-[#f0ebe3]"
                  }
                >
                  {link.label}
                </span>
                {pathname === link.href && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-4 right-4 h-px bg-[#c8a96e]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* CTA button desktop */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="text-[12px] tracking-[0.2em] uppercase px-6 py-2.5 rounded-full border border-[#e8d5b5]/10 text-[#9a8e7f] hover:border-[#c8a96e] hover:text-[#c8a96e] transition-all duration-500"
            >
              Say Hello
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden relative w-8 h-8 flex items-center justify-center"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className="sr-only">Menu</span>
            <div className="w-6 flex flex-col gap-1.5">
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                className="block h-px w-full bg-[#f0ebe3] origin-center"
                transition={{ duration: 0.3 }}
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                className="block h-px w-full bg-[#f0ebe3]"
                transition={{ duration: 0.3 }}
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="block h-px w-full bg-[#f0ebe3] origin-center"
                transition={{ duration: 0.3 }}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-[#0d0c0a]/98 backdrop-blur-xl flex items-center justify-center"
            style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}
          >
            <nav className="flex flex-col items-center gap-8">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`text-3xl font-serif tracking-wide transition-colors duration-300 ${
                      pathname === link.href
                        ? "text-[#c8a96e]"
                        : "text-[#f0ebe3] hover:text-[#c8a96e]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 flex gap-6"
              >
                {["TikTok", "Instagram", "YouTube"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="text-xs tracking-widest uppercase text-[#9a8e7f] hover:text-[#c8a96e] transition-colors"
                  >
                    {s}
                  </a>
                ))}
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

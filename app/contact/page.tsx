"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import TextReveal from "@/components/TextReveal";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Left — info */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[10px] tracking-[0.3em] uppercase text-[#c8a96e] block mb-4"
            >
              Contact
            </motion.span>
            <TextReveal
              tag="h1"
              className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-[1.05] mb-8"
            >
              Say Hello
            </TextReveal>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <p className="text-[#9a8e7f] text-base leading-relaxed mb-4 max-w-md">
                Have a collaboration idea, spotted a fairy fort I should visit,
                or just want to argue about the best pub in Dublin?
              </p>
              <p className="text-[#9a8e7f]/60 text-sm mb-8 max-w-md font-serif italic">
                I reply to everything — unless I&apos;m stuck behind sheep on a
                single-track road, which happens more than you&apos;d think.
              </p>

              <div className="space-y-6">
                {/* Email */}
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f] block mb-2">
                    Email
                  </span>
                  <a
                    href="mailto:hello@driftofeire.com"
                    className="text-[#e8d5b5] hover:text-[#c8a96e] transition-colors duration-300 text-lg"
                  >
                    hello@driftofeire.com
                  </a>
                </div>

                {/* Socials */}
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f] block mb-3">
                    Social
                  </span>
                  <div className="flex gap-3">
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
                        className="w-11 h-11 rounded-full border border-[#e8d5b5]/10 flex items-center justify-center text-[11px] tracking-wider text-[#9a8e7f] hover:border-[#c8a96e] hover:text-[#c8a96e] transition-all duration-300"
                      >
                        {social.name}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Based in */}
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f] block mb-2">
                    Based in
                  </span>
                  <p className="text-[#e8d5b5]">Dublin, Ireland ☘️</p>
                  <p className="text-[#9a8e7f] text-xs mt-1 font-serif italic">
                    (or wherever the road takes me)
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — form */}
          <div>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="h-full flex items-center justify-center"
              >
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
                    className="text-5xl mb-6"
                  >
                    🍀
                  </motion.div>
                  <h2 className="text-3xl font-serif font-bold text-[#e8d5b5] mb-4">
                    Message Sent!
                  </h2>
                  <p className="text-[#9a8e7f] max-w-sm font-serif italic">
                    Grand stuff. I&apos;ll get back to you faster than a Guinness
                    settles — well, almost.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", message: "" });
                    }}
                    className="mt-8 text-sm text-[#c8a96e] hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                onSubmit={handleSubmit}
                className="glass-warm rounded-2xl p-8 md:p-10 space-y-6"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f] mb-3"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-white/[0.03] border-b border-[#e8d5b5]/10 px-0 py-3 text-[#f0ebe3] placeholder-[#9a8e7f]/30 focus:outline-none focus:border-[#c8a96e] transition-colors duration-500 text-base"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f] mb-3"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-white/[0.03] border-b border-[#e8d5b5]/10 px-0 py-3 text-[#f0ebe3] placeholder-[#9a8e7f]/30 focus:outline-none focus:border-[#c8a96e] transition-colors duration-500 text-base"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-[10px] tracking-[0.2em] uppercase text-[#9a8e7f] mb-3"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-white/[0.03] border-b border-[#e8d5b5]/10 px-0 py-3 text-[#f0ebe3] placeholder-[#9a8e7f]/30 focus:outline-none focus:border-[#c8a96e] transition-colors duration-500 text-base resize-none"
                    placeholder="Tell me about your favourite Irish pub, a fairy fort sighting, or whatever's on your mind..."
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-[#c8a96e] text-[#0d0c0a] py-4 rounded-full font-medium tracking-wider text-sm uppercase hover:bg-[#e8d5b5] transition-colors duration-500 mt-4"
                >
                  Send Message ☘️
                </motion.button>
              </motion.form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

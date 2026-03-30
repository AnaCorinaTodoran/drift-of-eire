"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  type: "sparkle" | "orb" | "trail" | "star";
  color: string;
  glow: number;
}

const COLORS_BRIGHT = [
  "rgba(220,190,130,0.9)",   // bright gold
  "rgba(255,220,150,0.8)",   // hot gold
  "rgba(232,213,181,0.7)",   // cream
  "rgba(120,200,140,0.6)",   // fairy green
  "rgba(255,255,220,0.8)",   // white fairy light
  "rgba(200,169,110,0.85)",  // classic gold
];

export default function FairyDust() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mouseParticles, setMouseParticles] = useState<Particle[]>([]);
  const nextIdRef = useRef(1000);

  useEffect(() => {
    const types: Particle["type"][] = ["sparkle", "orb", "trail", "star"];
    const generated: Particle[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 6 + 3,
      delay: Math.random() * 10,
      duration: Math.random() * 8 + 5,
      drift: (Math.random() - 0.5) * 100,
      type: types[Math.floor(Math.random() * types.length)],
      color: COLORS_BRIGHT[Math.floor(Math.random() * COLORS_BRIGHT.length)],
      glow: Math.random() * 15 + 10,
    }));
    setParticles(generated);
  }, []);

  // Spawn LOTS of particles on mouse move
  const handleMouseMove = useCallback((e: MouseEvent) => {
    // Spawn 2-4 particles per qualifying move event (~60% of moves)
    if (Math.random() > 0.6) return;

    const count = Math.floor(Math.random() * 3) + 2;
    const newParticles: Particle[] = [];

    for (let i = 0; i < count; i++) {
      const id = nextIdRef.current++;
      const spread = 20; // px spread from cursor
      const offsetX = (Math.random() - 0.5) * spread;
      const offsetY = (Math.random() - 0.5) * spread;

      newParticles.push({
        id,
        x: ((e.clientX + offsetX) / window.innerWidth) * 100,
        y: ((e.clientY + offsetY) / window.innerHeight) * 100,
        size: Math.random() * 8 + 4, // 4-12px — much bigger
        delay: Math.random() * 0.1,
        duration: Math.random() * 1.5 + 0.8,
        drift: (Math.random() - 0.5) * 50,
        type: Math.random() > 0.7 ? "star" : "sparkle",
        color: COLORS_BRIGHT[Math.floor(Math.random() * COLORS_BRIGHT.length)],
        glow: Math.random() * 20 + 12, // much bigger glow
      });
    }

    setMouseParticles((prev) => [...prev.slice(-40), ...newParticles]);
  }, []);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth >= 768) {
      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }
  }, [handleMouseMove]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[45] overflow-hidden">
      <AnimatePresence>
        {/* Ambient particles — fewer on mobile for performance */}
        {(isMobile ? particles.slice(0, 20) : particles).map((p) => {
          if (p.type === "star") {
            return (
              <motion.div
                key={p.id}
                className="absolute text-[#c8a96e]"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  fontSize: `${p.size + 4}px`,
                  textShadow: `0 0 ${p.glow}px rgba(200,169,110,0.8), 0 0 ${p.glow * 2}px rgba(200,169,110,0.4)`,
                }}
                animate={{
                  y: [0, -30 - Math.random() * 40, 0],
                  x: [0, p.drift * 0.5, 0],
                  opacity: [0, 1, 0.5, 0.9, 0],
                  rotate: [0, 180, 360],
                  scale: [0.3, 1.2, 0.6, 1.3, 0.3],
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                ✦
              </motion.div>
            );
          }

          if (p.type === "orb") {
            return (
              <motion.div
                key={p.id}
                className="absolute rounded-full"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: p.size * 4,
                  height: p.size * 4,
                  background: `radial-gradient(circle, ${p.color} 0%, rgba(200,169,110,0.15) 40%, transparent 70%)`,
                  boxShadow: `0 0 ${p.glow * 3}px ${p.color}, 0 0 ${p.glow * 5}px rgba(200,169,110,0.2), 0 0 ${p.glow * 8}px rgba(200,169,110,0.08)`,
                }}
                animate={{
                  y: [0, -50 - Math.random() * 60, 0],
                  x: [0, p.drift, 0],
                  opacity: [0, 0.7, 0.3, 0.8, 0],
                  scale: [0.4, 1.4, 0.6, 1.2, 0.4],
                }}
                transition={{
                  duration: p.duration * 1.2,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            );
          }

          // sparkle and trail
          return (
            <motion.div
              key={p.id}
              className="absolute rounded-full"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                background: `radial-gradient(circle, ${p.color} 0%, rgba(200,169,110,0.2) 60%, transparent 100%)`,
                boxShadow: `0 0 ${p.glow}px ${p.color}, 0 0 ${p.glow * 2.5}px rgba(200,169,110,0.3)`,
              }}
              animate={{
                y: p.type === "trail"
                  ? [0, -80 - Math.random() * 100, -160]
                  : [0, -40 - Math.random() * 60, 0],
                x: [0, p.drift, p.type === "trail" ? p.drift * 1.5 : 0],
                opacity: p.type === "trail"
                  ? [0, 1, 0.7, 0]
                  : [0, 1, 0.4, 1, 0],
                scale: [0.5, 1.5, 0.8, 1.3, 0.4],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          );
        })}

        {/* Mouse trail particles — desktop only */}
        {!isMobile && mouseParticles.map((p) =>
          p.type === "star" ? (
            <motion.div
              key={`m-${p.id}`}
              className="absolute text-[#e8d5b5]"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                fontSize: `${p.size + 6}px`,
                textShadow: `0 0 ${p.glow}px rgba(255,220,150,0.9), 0 0 ${p.glow * 2}px rgba(200,169,110,0.6), 0 0 ${p.glow * 4}px rgba(200,169,110,0.2)`,
              }}
              initial={{ opacity: 1, scale: 1.2, rotate: 0 }}
              animate={{
                y: -50 - Math.random() * 40,
                x: p.drift,
                opacity: 0,
                scale: 0,
                rotate: 180 + Math.random() * 180,
              }}
              transition={{
                duration: p.duration,
                ease: "easeOut",
              }}
            >
              ✦
            </motion.div>
          ) : (
            <motion.div
              key={`m-${p.id}`}
              className="absolute rounded-full"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                background: `radial-gradient(circle, rgba(255,230,170,0.95) 0%, rgba(200,169,110,0.5) 40%, rgba(200,169,110,0.1) 70%, transparent 100%)`,
                boxShadow: `0 0 ${p.glow}px rgba(255,220,150,0.7), 0 0 ${p.glow * 2}px rgba(200,169,110,0.4), 0 0 ${p.glow * 4}px rgba(200,169,110,0.15)`,
              }}
              initial={{ opacity: 1, scale: 1.3 }}
              animate={{
                y: -40 - Math.random() * 30,
                x: p.drift,
                opacity: 0,
                scale: 0,
              }}
              transition={{
                duration: p.duration,
                ease: "easeOut",
              }}
            />
          )
        )}
      </AnimatePresence>
    </div>
  );
}

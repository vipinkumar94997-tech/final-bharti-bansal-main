"use client";

import { motion } from "framer-motion";

const particles = [
  { id: 0, left: 8, top: 14, size: 5, duration: 7, delay: 0.2 },
  { id: 1, left: 21, top: 68, size: 9, duration: 11, delay: 1.4 },
  { id: 2, left: 34, top: 32, size: 6, duration: 9, delay: 2.8 },
  { id: 3, left: 47, top: 82, size: 11, duration: 13, delay: 0.8 },
  { id: 4, left: 60, top: 20, size: 7, duration: 8, delay: 3.2 },
  { id: 5, left: 73, top: 57, size: 4, duration: 12, delay: 1.9 },
  { id: 6, left: 86, top: 9, size: 10, duration: 10, delay: 0.5 },
  { id: 7, left: 94, top: 74, size: 6, duration: 14, delay: 2.4 },
  { id: 8, left: 13, top: 89, size: 8, duration: 8.5, delay: 3.6 },
  { id: 9, left: 27, top: 45, size: 5, duration: 12.5, delay: 1.1 },
  { id: 10, left: 41, top: 7, size: 12, duration: 9.5, delay: 2.1 },
  { id: 11, left: 55, top: 63, size: 7, duration: 13.5, delay: 0.3 },
  { id: 12, left: 68, top: 38, size: 9, duration: 7.5, delay: 3.8 },
  { id: 13, left: 81, top: 91, size: 4, duration: 11.5, delay: 1.7 },
  { id: 14, left: 90, top: 27, size: 8, duration: 10.5, delay: 2.9 },
  { id: 15, left: 5, top: 53, size: 10, duration: 6.5, delay: 0.9 },
  { id: 16, left: 38, top: 76, size: 5, duration: 12, delay: 3.4 },
  { id: 17, left: 76, top: 4, size: 7, duration: 9, delay: 1.3 },
] as const;

/**
 * Decorative background for page headers:
 * - Soft gradient overlay
 * - Light grid pattern
 * - Floating particles
 *
 * Place inside a `relative overflow-hidden` section as the first child(ren).
 */
const PageHeaderBg = () => {
  return (
    <>
      {/* Base solid — darker than primary */}
      <div className="absolute inset-0 bg-primary-dark" />
      <div className="absolute inset-0 bg-[hsl(0_0%_0%/0.18)]" />

      {/* Soft gradient sheen */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-[hsl(0_0%_0%/0.25)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[hsl(0_0%_0%/0.3)] via-transparent to-transparent" />

      {/* Glow blobs */}
      <div className="absolute -top-10 left-10 w-72 h-72 rounded-full bg-primary-glow/30 blur-3xl" />
      <div className="absolute -bottom-16 right-10 w-96 h-96 rounded-full bg-primary-foreground/10 blur-3xl" />

      {/* Light grid */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--primary-foreground) / 0.5) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary-foreground) / 0.5) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 85%)",
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-primary-foreground/40 shadow-[0_0_10px_hsl(var(--primary-foreground)/0.6)]"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </>
  );
};

export default PageHeaderBg;

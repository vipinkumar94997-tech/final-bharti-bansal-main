import { motion } from "framer-motion";

/**
 * Hero decoration — darker grid + subtle floating dots only.
 * Rotating geometric shapes removed for a cleaner look.
 */
const HeroDecor = () => {
  return (
    <>
      {/* Darker grid */}
      <div
        className="absolute inset-0 opacity-[0.55] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--primary) / 0.28) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary) / 0.28) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at center, black 35%, transparent 88%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 35%, transparent 88%)",
        }}
      />

      {/* Subtle floating dot particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => {
          const left = (i * 61 + 7) % 100;
          const top = (i * 43 + 11) % 100;
          const size = 3 + ((i * 5) % 5);
          return (
            <motion.span
              key={i}
              className="absolute rounded-full bg-primary/40 shadow-[0_0_8px_hsl(var(--primary)/0.4)]"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
              }}
              animate={{
                y: [0, -25, 0],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 7 + (i % 5),
                delay: (i % 4) * 0.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </div>
    </>
  );
};

export default HeroDecor;

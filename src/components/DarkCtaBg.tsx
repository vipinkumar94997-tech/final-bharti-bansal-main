import { motion } from "framer-motion";

/**
 * Dark CTA background — gradient + grid + animated glowing particles.
 * Place inside a `relative overflow-hidden` section as the first child.
 */
const DarkCtaBg = () => {
  return (
    <>
      {/* Dark gradient base */}
      <div className="absolute inset-0 bg-[hsl(187_85%_15%)]" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-[hsl(187_80%_18%)] to-[hsl(200_85%_12%)]" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--primary-foreground) / 0.6) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary-foreground) / 0.6) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-primary-glow opacity-30 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-primary opacity-20 blur-3xl" />

      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 22 }).map((_, i) => {
          const left = (i * 53) % 100;
          const top = (i * 37) % 100;
          const size = 3 + ((i * 7) % 9);
          return (
            <motion.span
              key={i}
              className="absolute rounded-full bg-primary-foreground/50 shadow-[0_0_12px_hsl(var(--primary-foreground)/0.7)]"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
              }}
              animate={{
                y: [0, -40, 0],
                opacity: [0.2, 0.9, 0.2],
                scale: [1, 1.4, 1],
              }}
              transition={{
                duration: 6 + (i % 5),
                delay: (i % 4) * 0.7,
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

export default DarkCtaBg;

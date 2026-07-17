"use client";

import OptimizedImage from "@/components/OptimizedImage";

import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { ChevronRight, Images } from "lucide-react";

export interface BeforeAfterItem {
  id: string;
  before_image_url: string;
  after_image_url: string;
  caption: string | null;
  display_order: number;
}

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.55 } }),
};

const BeforeAfterImageSection = ({ items }: { items: BeforeAfterItem[] }) => {

  if (items.length === 0) return null;

  return (
    <section className="relative overflow-hidden section-padding before-after-texture">
      <div className="absolute inset-x-0 top-0 h-px bg-primary/20" aria-hidden="true" />
      <motion.div
        className="absolute left-0 top-12 h-16 w-full before-after-scanline opacity-60"
        animate={{ x: ["-12%", "12%", "-12%"] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <div className="container mx-auto relative z-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-card/80 border border-primary/20 text-primary rounded-full px-4 py-1.5 text-sm font-semibold mb-3 shadow-card backdrop-blur-sm">
            <Images className="w-4 h-4" />
            Before After Image
          </div>
          <h2>Treatment Progress In Pictures</h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Clear visual results from patient treatment journeys.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {items.map((item, i) => (
            <motion.article
              key={item.id}
              custom={i + 1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl bg-card/90 border border-border/70 shadow-card backdrop-blur-sm"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-primary" aria-hidden="true" />
              <div className="grid grid-cols-2 gap-1.5 p-2">
                <div className="relative overflow-hidden rounded-xl bg-muted">
                  <OptimizedImage
                    src={item.before_image_url}
                    alt={`Before - ${item.caption || "Treatment result"}`}
                    className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-0 left-0 right-0 bg-foreground/80 text-background text-center py-2 text-xs sm:text-sm font-bold uppercase tracking-wider">Before</div>
                </div>
                <div className="relative overflow-hidden rounded-xl bg-muted">
                  <OptimizedImage
                    src={item.after_image_url}
                    alt={`After - ${item.caption || "Treatment result"}`}
                    className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground text-center py-2 text-xs sm:text-sm font-bold uppercase tracking-wider">After</div>
                </div>
              </div>
              {item.caption && <p className="px-4 pb-4 text-sm text-muted-foreground">{item.caption}</p>}
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link to="/before-after" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:bg-primary-dark transition-all shadow-primary">
            View All Results <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterImageSection;

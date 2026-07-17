import OptimizedImage from "@/components/OptimizedImage";

import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

interface BeforeAfterItem {
  id: string;
  before_image_url: string;
  after_image_url: string;
  caption: string;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const BeforeAfterSection = ({ items, loading }: { items: BeforeAfterItem[]; loading: boolean }) => {
  if (loading) {
    return (
      <section className="section-padding">
        <div className="flex justify-center"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
      </section>
    );
  }

  if (items.length === 0) return null;

  // Display items in pairs (before + after side by side), like the reference image
  return (
    <section className="section-alt section-padding">
      <div className="container mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-12">
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Results</p>
          <h2>Happy Stories After Treatment</h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {items.map((item, i) => (
            <>
              {/* Before */}
              <motion.div
                key={`before-${item.id}`}
                custom={i * 2}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="relative rounded-xl overflow-hidden shadow-card"
              >
                <OptimizedImage
                  src={item.before_image_url}
                  alt={`Before - ${item.caption || "Treatment"}`}
                  className="w-full aspect-[3/4] object-cover"
                  loading="lazy"
                />
                <div className="absolute top-0 left-0 right-0 bg-foreground/80 text-background text-center py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider">
                  Before
                </div>
              </motion.div>

              {/* After */}
              <motion.div
                key={`after-${item.id}`}
                custom={i * 2 + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="relative rounded-xl overflow-hidden shadow-card"
              >
                <OptimizedImage
                  src={item.after_image_url}
                  alt={`After - ${item.caption || "Treatment"}`}
                  className="w-full aspect-[3/4] object-cover"
                  loading="lazy"
                />
                <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground text-center py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider">
                  After
                </div>
              </motion.div>
            </>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSection;

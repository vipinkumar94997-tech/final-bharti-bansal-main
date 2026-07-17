"use client";

import OptimizedImage from "@/components/OptimizedImage";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Link } from "@/lib/router-compat";
import patient1 from "@/assets/patients/patient1.webp";
import patient2 from "@/assets/patients/patient2.webp";
import patient3 from "@/assets/patients/patient3.webp";
import patient4 from "@/assets/patients/patient4.webp";

const patientAvatars = [patient1, patient2, patient3, patient4];

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  image_url?: string | null;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const TestimonialsSection = ({ reviews }: { reviews: Testimonial[] }) => {

  if (reviews.length === 0) return null;

  return (
    <section className="section-padding">
      <div className="container mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-12">
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Patient Reviews</p>
          <h2>What Our Patients Say</h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Real stories from patients who trusted us with their neurological care.</p>
        </motion.div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {reviews.map((r, i) => {
            const pastels = [
              { bg: "bg-[hsl(187_70%_96%)]", accent: "bg-[hsl(187_70%_45%)]", ring: "ring-[hsl(187_60%_75%)]" },
              { bg: "bg-[hsl(174_55%_94%)]", accent: "bg-[hsl(174_65%_38%)]", ring: "ring-[hsl(174_50%_72%)]" },
              { bg: "bg-[hsl(200_70%_96%)]", accent: "bg-[hsl(200_70%_45%)]", ring: "ring-[hsl(200_60%_75%)]" },
              { bg: "bg-[hsl(160_55%_94%)]", accent: "bg-[hsl(160_60%_35%)]", ring: "ring-[hsl(160_50%_70%)]" },
            ];
            const p = pastels[i % pastels.length];
            return (
              <motion.div
                key={r.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className={`${p.bg} rounded-2xl p-7 shadow-card ring-1 ${p.ring} hover:shadow-elevated hover:-translate-y-1 transition-all relative break-inside-avoid overflow-hidden group`}
              >
                {/* Top accent bar */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 ${p.accent}`} />
                <Quote className="absolute top-5 right-5 w-12 h-12 text-foreground/[0.06] group-hover:text-foreground/10 transition-colors" />
                <div className="flex gap-0.5 mb-4">
                  {[...Array(r.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-foreground/80 leading-relaxed text-sm italic relative z-10">"{r.text}"</p>
                <div className="flex items-center gap-3 border-t border-foreground/10 pt-4 mt-5">
                  <div className={`w-11 h-11 rounded-full overflow-hidden ring-2 ${p.ring} shrink-0 shadow-md`}>
                    <OptimizedImage src={r.image_url || patientAvatars[i % patientAvatars.length]} alt={r.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div>
                    <span className="font-semibold text-sm text-foreground">{r.name}</span>
                    <p className="text-xs text-foreground/60">Verified Patient</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <Link to="/reviews" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all text-sm">
            See All Reviews →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

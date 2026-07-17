"use client";

import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import PageHeaderBg from "@/components/PageHeaderBg";
import { Sparkles } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import VideoCard, { VideoCardData } from "@/components/VideoCard";

interface VideoItem extends VideoCardData {
  display_order: number;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.5 } }),
};

const BeforeAfter = ({ videos }: { videos: VideoItem[] }) => {

  useSEO({
    title: "Patient Recovery Stories — Before & After | Dr. Bharti Bansal",
    description: "Real patient recovery testimonials and before-and-after stories from Dr. Bharti Bansal Neuro Clinic in Agra.",
    path: "/before-after",
  });

  return (
    <Layout>
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <PageHeaderBg />
        <div className="container mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white rounded-full px-4 py-1.5 text-sm font-medium mb-3 backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            Results
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-primary-foreground">Before & After</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-primary-foreground/70 mt-3 max-w-lg mx-auto">
            Watch real patient recovery stories and treatment results from Dr. Bharti Bansal Neuro Clinic.
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          {videos.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {videos.map((v, i) => (
                <motion.div key={v.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                  <VideoCard data={v} />
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-12">No before & after videos added yet.</p>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default BeforeAfter;

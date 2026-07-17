"use client";

import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import VideoCard, { VideoCardData } from "@/components/VideoCard";

export interface VideoItem extends VideoCardData {
  display_order: number;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.5 } }),
};

const BeforeAfterVideoSection = ({ videos }: { videos: VideoItem[] }) => {

  if (videos.length === 0) return null;

  // Show first 4 videos on the homepage in strict admin order.
  const previewVideos = videos.slice(0, 4);

  return (
    <section className="section-alt section-padding">
      <div className="container mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-12">
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Results</p>
          <h2>Happy Stories After Treatment</h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Watch real patient recovery stories and treatment results.</p>
        </motion.div>

        {previewVideos.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
            {previewVideos.map((v, i) => (
              <motion.div key={v.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <VideoCard data={v} />
              </motion.div>
            ))}
          </div>
        )}

        {videos.length > 4 && (
          <div className="text-center mt-8">
            <Link to="/before-after" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:bg-primary-dark transition-all shadow-primary">
              View All Results <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default BeforeAfterVideoSection;

"use client";

import OptimizedImage from "@/components/OptimizedImage";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/Layout";
import PageHeaderBg from "@/components/PageHeaderBg";
import { X, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import type { Tables } from "@/types/database";
import { useSEO } from "@/hooks/useSEO";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.04, duration: 0.4 } }),
};

const Gallery = ({ images }: { images: Tables<"gallery">[] }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);

  useSEO({
    title: "Clinic Gallery — Dr. Bharti Bansal Neuro Clinic, Agra",
    description: "A look inside Dr. Bharti Bansal Neuro Clinic in Agra — modern facilities, patient care moments and clinic ambience.",
    path: "/gallery",
  });

  const close = useCallback(() => setSelectedIndex(null), []);
  const goPrev = useCallback(() => {
    setDirection(-1);
    setSelectedIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  }, [images.length]);
  const goNext = useCallback(() => {
    setDirection(1);
    setSelectedIndex((i) => (i === null ? null : (i + 1) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, close, goPrev, goNext]);

  const current = selectedIndex !== null ? images[selectedIndex] : null;

  return (
    <Layout>
      {/* Attractive Hero */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <PageHeaderBg />
        <div className="container mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white rounded-full px-4 py-1.5 text-sm font-medium mb-3 backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            Insight of Clinic
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-primary-foreground">Our Gallery</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.2 } }} className="text-primary-foreground/70 mt-3 max-w-xl mx-auto">
            Each image is a personal tale. Step into our gallery, and let the pictures speak a thousand words.
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          {images.length === 0 ? (
            <p className="text-center text-muted-foreground py-20">No gallery images yet.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {images.map((img, i) => (
                <motion.button
                  key={img.id}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  onClick={() => { setDirection(1); setSelectedIndex(i); }}
                  className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group shadow-card hover-lift focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <OptimizedImage
                    src={img.image_url}
                    alt={img.caption || `Gallery ${i + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {img.caption && (
                    <span className="absolute bottom-2 left-2 right-2 text-background text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity line-clamp-2">
                      {img.caption}
                    </span>
                  )}
                </motion.button>
              ))}
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {current && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 bg-foreground/95 backdrop-blur-sm flex items-center justify-center p-4"
          >
            {/* Close */}
            <button
              onClick={(e) => { e.stopPropagation(); close(); }}
              aria-label="Close"
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-background/10 hover:bg-background/20 text-background flex items-center justify-center transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Counter */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 text-background/80 text-sm font-medium">
              {selectedIndex + 1} / {images.length}
            </div>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              aria-label="Previous"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-background/10 hover:bg-background/25 text-background flex items-center justify-center transition-all z-10"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              aria-label="Next"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-background/10 hover:bg-background/25 text-background flex items-center justify-center transition-all z-10"
            >
              <ChevronRight className="w-7 h-7" />
            </button>

            {/* Image */}
            <div className="relative w-full max-w-5xl flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait" custom={direction}>
                <motion.img
                  key={current.id}
                  src={current.image_url}
                  alt={current.caption || "Gallery image"}
                  initial={{ opacity: 0, x: direction * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -60 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="max-w-full max-h-[80vh] rounded-xl object-contain shadow-elevated"
                />
              </AnimatePresence>
              {current.caption && (
                <p className="mt-4 text-background/90 text-sm sm:text-base text-center max-w-2xl">
                  {current.caption}
                </p>
              )}

              {/* Thumbnail strip */}
              <div className="hidden sm:flex mt-5 gap-2 max-w-full overflow-x-auto pb-1 px-2">
                {images.map((img, i) => (
                  <button
                    key={img.id}
                    aria-label={`View image ${i + 1}${img.caption ? `: ${img.caption}` : ""}`}
                    onClick={() => { setDirection(i > selectedIndex ? 1 : -1); setSelectedIndex(i); }}
                    className={`shrink-0 w-14 h-14 rounded-lg overflow-hidden ring-2 transition-all ${i === selectedIndex ? "ring-primary scale-105" : "ring-transparent opacity-60 hover:opacity-100"}`}
                  >
                    <OptimizedImage src={img.image_url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Gallery;

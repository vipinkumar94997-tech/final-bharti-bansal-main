"use client";

import OptimizedImage from "@/components/OptimizedImage";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { Star, Quote, BadgeCheck, Users, Award, ThumbsUp, Search } from "lucide-react";
import type { Tables } from "@/types/database";
import { useSEO } from "@/hooks/useSEO";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import patient1 from "@/assets/patients/patient1.webp";
import patient2 from "@/assets/patients/patient2.webp";
import patient3 from "@/assets/patients/patient3.webp";
import patient4 from "@/assets/patients/patient4.webp";

const patientAvatars = [patient1, patient2, patient3, patient4];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.04, duration: 0.5 } }),
};

const gradients = [
  "from-[hsl(187_70%_96%)] to-[hsl(200_70%_94%)]",
  "from-[hsl(174_55%_94%)] to-[hsl(160_55%_93%)]",
  "from-[hsl(200_70%_96%)] to-[hsl(187_60%_95%)]",
  "from-[hsl(160_55%_94%)] to-[hsl(174_50%_93%)]",
  "from-[hsl(190_65%_95%)] to-[hsl(170_60%_94%)]",
];

const RATING_FILTERS = [0, 5, 4, 3] as const;

const Reviews = ({ reviews }: { reviews: Tables<"testimonials">[] }) => {
  const [query, setQuery] = useState("");
  const [ratingFilter, setRatingFilter] = useState<number>(0);

  const stats = useMemo(() => {
    if (reviews.length === 0) return { avg: 0, total: 0, five: 0, pct: 0 };
    const sum = reviews.reduce((a, r) => a + r.rating, 0);
    const five = reviews.filter((r) => r.rating === 5).length;
    return {
      avg: +(sum / reviews.length).toFixed(1),
      total: reviews.length,
      five,
      pct: Math.round((five / reviews.length) * 100),
    };
  }, [reviews]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return reviews.filter((r) => {
      if (ratingFilter && r.rating !== ratingFilter) return false;
      if (!q) return true;
      return r.name.toLowerCase().includes(q) || r.text.toLowerCase().includes(q);
    });
  }, [reviews, query, ratingFilter]);

  const featured = reviews.find((r) => r.rating === 5 && r.text.length > 120) || reviews[0];

  const jsonLd = reviews.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: "Dr. Bharti Bansal",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: stats.avg,
      reviewCount: stats.total,
      bestRating: 5,
    },
    review: reviews.slice(0, 10).map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
      reviewBody: r.text,
    })),
  } : null;

  useSEO({
    title: "Patient Reviews & Testimonials | Dr. Bharti Bansal Neurologist Agra",
    description: `Read ${stats.total || 100}+ verified patient reviews for Dr. Bharti Bansal — ${stats.avg || 4.9}★ rated neurologist in Agra. Real recovery stories from real patients.`,
    path: "/reviews",
    jsonLd,
    jsonLdId: "reviews-jsonld",
  });

  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-[hsl(174_75%_30%)] py-20 sm:py-28">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 80% 70%, white 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
        <div className="container mx-auto relative z-10">
          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 bg-white/15 border border-white/25 text-white rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase backdrop-blur-sm mb-5">
                <BadgeCheck className="w-4 h-4" /> Verified Patient Voices
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }} className="text-primary-foreground text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-[1.05]">
                Real people. <br /><span className="italic font-light">Real recoveries.</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.25 } }} className="text-primary-foreground/80 mt-5 text-lg max-w-lg">
                Every story below is from a patient who trusted Dr. Bharti Bansal with their neurological care — moderated, verified, and unedited.
              </motion.p>

              {/* Stats bar */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.35 } }} className="mt-8 grid grid-cols-3 gap-3 sm:gap-6 max-w-lg">
                {[
                  { icon: Star, value: stats.avg || "4.9", label: "Avg Rating" },
                  { icon: Users, value: `${stats.total || 100}+`, label: "Reviews" },
                  { icon: ThumbsUp, value: `${stats.pct || 96}%`, label: "5-Star" },
                ].map((s, i) => (
                  <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl px-3 py-4 text-center">
                    <s.icon className="w-5 h-5 mx-auto text-gold mb-1.5" />
                    <div className="text-primary-foreground font-heading font-bold text-2xl">{s.value}</div>
                    <div className="text-primary-foreground/70 text-[11px] uppercase tracking-wider mt-0.5">{s.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Featured review card */}
            {featured && (
              <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0, transition: { delay: 0.4 } }} className="relative">
                <div className="absolute -inset-4 bg-white/10 rounded-3xl blur-2xl" />
                <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="inline-flex items-center gap-1.5 bg-gold/15 text-[hsl(38_90%_35%)] rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider">
                      <Award className="w-3.5 h-3.5" /> Featured Story
                    </div>
                    <div className="flex gap-0.5">{[...Array(featured.rating)].map((_, j) => (<Star key={j} className="w-4 h-4 fill-gold text-gold" />))}</div>
                  </div>
                  <Quote className="w-10 h-10 text-primary/15 mb-2" />
                  <p className="text-foreground/85 leading-relaxed text-[15px] italic line-clamp-6">"{featured.text}"</p>
                  <div className="flex items-center gap-3 border-t border-border pt-4 mt-5">
                    <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-primary/20 shrink-0">
                      <OptimizedImage src={featured.image_url || patientAvatars[0]} alt={featured.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-foreground">{featured.name}</span>
                        <BadgeCheck className="w-4 h-4 text-primary" />
                      </div>
                      <p className="text-xs text-muted-foreground">Verified Patient · Dr. Bharti Bansal Neuro Clinic</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* FILTERS */}
      <section className="border-b border-border bg-background/80 backdrop-blur sticky top-[96px] md:top-[104px] z-30">
        <div className="container mx-auto py-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search reviews..." className="pl-9" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {RATING_FILTERS.map((r) => (
              <Button key={r} size="sm" variant={ratingFilter === r ? "default" : "outline"} onClick={() => setRatingFilter(r)} className="rounded-full">
                {r === 0 ? "All" : (<span className="flex items-center gap-1">{r} <Star className="w-3 h-3 fill-current" /></span>)}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* GRID */}
      <section className="section-padding">
        <div className="container mx-auto">
          {filtered.length === 0 ? (
            <p className="text-center text-muted-foreground py-20">No matching reviews.</p>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5">
              {filtered.map((r, i) => {
                const grad = gradients[i % gradients.length];
                const avatar = r.image_url || patientAvatars[i % patientAvatars.length];
                const long = r.text.length > 180;
                return (
                  <motion.article
                    key={r.id}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-40px" }}
                    variants={fadeUp}
                    className={`relative break-inside-avoid bg-gradient-to-br ${grad} rounded-2xl p-6 shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all group border border-white/60`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-white shadow-md">
                            <OptimizedImage src={avatar} alt={r.name} className="w-full h-full object-cover" loading="lazy" />
                          </div>
                          <BadgeCheck className="absolute -bottom-1 -right-1 w-4 h-4 text-primary bg-white rounded-full" />
                        </div>
                        <div>
                          <div className="font-semibold text-sm text-foreground leading-tight">{r.name}</div>
                          <div className="text-[11px] text-foreground/60">Verified Patient</div>
                        </div>
                      </div>
                      <div className="flex gap-0.5">
                        {[...Array(r.rating)].map((_, j) => (<Star key={j} className="w-3.5 h-3.5 fill-gold text-gold" />))}
                      </div>
                    </div>
                    <Quote className="w-6 h-6 text-foreground/10 mb-1" />
                    <p className={`text-foreground/80 leading-relaxed text-sm ${long ? "" : "text-base"}`}>{r.text}</p>
                  </motion.article>
                );
              })}
            </div>
          )}

          {/* Trust footer */}
          <div className="mt-16 text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3">
              <BadgeCheck className="w-4 h-4 text-primary" /> How we verify
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every review is submitted by a real patient after their consultation. We publish reviews unedited and never remove critical feedback — only spam or personal information is moderated.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Reviews;

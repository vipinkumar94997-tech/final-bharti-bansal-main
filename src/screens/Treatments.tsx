"use client";

import OptimizedImage from "@/components/OptimizedImage";

import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import PageHeaderBg from "@/components/PageHeaderBg";
import DarkCtaBg from "@/components/DarkCtaBg";
import {
  ArrowRight,
  Brain,
  Activity,
  ShieldCheck,
  Microscope,
  HeartPulse,
  Stethoscope,
  CalendarCheck,
  ClipboardList,
  Pill,
  Smile,
} from "lucide-react";
import { Link } from "@/lib/router-compat";
import type { Tables } from "@/types/database";
import AppointmentDialog from "@/components/AppointmentDialog";
import { useSEO } from "@/hooks/useSEO";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.5 } }),
};

const treatmentShadows = [
  "shadow-[0_10px_30px_-8px_hsl(28_85%_55%/0.45)] hover:shadow-[0_18px_45px_-10px_hsl(28_85%_55%/0.6)]",
  "shadow-[0_10px_30px_-8px_hsl(205_80%_50%/0.45)] hover:shadow-[0_18px_45px_-10px_hsl(205_80%_50%/0.6)]",
  "shadow-[0_10px_30px_-8px_hsl(265_60%_55%/0.45)] hover:shadow-[0_18px_45px_-10px_hsl(265_60%_55%/0.6)]",
  "shadow-[0_10px_30px_-8px_hsl(150_65%_40%/0.45)] hover:shadow-[0_18px_45px_-10px_hsl(150_65%_40%/0.6)]",
];

const specialties = [
  { icon: Brain, title: "Brain Disorders", desc: "Stroke, dementia, brain tumors and traumatic injuries.", bg: "bg-[hsl(187_70%_94%)]", color: "text-[hsl(187_70%_30%)]", ring: "ring-[hsl(187_60%_78%)]" },
  { icon: Activity, title: "Epilepsy & Seizures", desc: "Comprehensive evaluation and modern anti-seizure therapy.", bg: "bg-[hsl(174_55%_92%)]", color: "text-[hsl(174_65%_28%)]", ring: "ring-[hsl(174_50%_74%)]" },
  { icon: HeartPulse, title: "Migraine & Headache", desc: "Preventive care and acute relief from chronic headaches.", bg: "bg-[hsl(200_70%_94%)]", color: "text-[hsl(200_70%_30%)]", ring: "ring-[hsl(200_60%_78%)]" },
  { icon: Microscope, title: "Nerve & Spine", desc: "Neuropathies, sciatica, and complex spine-related issues.", bg: "bg-[hsl(160_55%_92%)]", color: "text-[hsl(160_60%_28%)]", ring: "ring-[hsl(160_50%_72%)]" },
  { icon: ShieldCheck, title: "Movement Disorders", desc: "Parkinson's disease, tremors and gait abnormalities.", bg: "bg-[hsl(210_70%_94%)]", color: "text-[hsl(210_70%_32%)]", ring: "ring-[hsl(210_60%_78%)]" },
  { icon: Stethoscope, title: "Sleep & Memory", desc: "Insomnia, sleep apnea screening, and memory assessments.", bg: "bg-[hsl(190_60%_92%)]", color: "text-[hsl(190_65%_28%)]", ring: "ring-[hsl(190_50%_72%)]" },
];

const steps = [
  { icon: CalendarCheck, title: "Book", desc: "Schedule your visit online or via WhatsApp in minutes." },
  { icon: ClipboardList, title: "Consult", desc: "Detailed history, neurological exam, and tailored tests." },
  { icon: Pill, title: "Treat", desc: "Personalized treatment plan with clear next steps." },
  { icon: Smile, title: "Recover", desc: "Ongoing follow-ups to ensure lasting recovery." },
];

const Treatments = ({ treatments }: { treatments: Tables<"treatments">[] }) => {
  const [appointmentOpen, setAppointmentOpen] = useState(false);

  useSEO({
    title: "Neurological Treatments in Agra | Dr. Bharti Bansal",
    description: "Comprehensive neurological treatments in Agra: migraine, epilepsy, stroke, Parkinson's, nerve and spine care by Dr. Bharti Bansal.",
    path: "/treatments",
    keywords: "neurology treatments Agra, migraine, epilepsy, stroke care, Parkinson treatment Agra",
  });

  return (
    <Layout>
      {/* Attractive Hero */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <PageHeaderBg />
        <div className="container mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white rounded-full px-4 py-1.5 text-sm font-medium mb-3 backdrop-blur-sm">
            <Brain className="w-4 h-4" />
            Expert Neurological Care
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-primary-foreground">Specialized Neurological Care</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.2 } }} className="text-primary-foreground/70 mt-3 max-w-xl mx-auto">
            Our neurology team offers personalized care, innovative treatments, and unwavering support.
          </motion.p>
        </div>
      </section>

      {/* Specialties grid (new section) */}
      <section className="section-padding">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-12">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Our Specialties</p>
            <h2>Areas We Specialize In</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">From common neurological conditions to complex disorders — comprehensive care under one roof.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {specialties.map((s, i) => (
              <motion.div
                key={s.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className={`${s.bg} rounded-2xl p-6 shadow-card ring-1 ${s.ring} hover:-translate-y-1 hover:shadow-primary transition-all group`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-background/80 backdrop-blur flex items-center justify-center mb-4 ${s.color} group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-sm`}>
                  <s.icon className="w-7 h-7" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">{s.title}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* All Treatments grid */}
      <section className="section-alt section-padding">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-10">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">All Treatments</p>
            <h2>Comprehensive Treatment Options</h2>
          </motion.div>

          {treatments.length === 0 ? (
            <p className="text-center text-muted-foreground py-20">No treatments available yet.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {treatments.map((t, i) => (
                <motion.div key={t.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                  <Link
                    to={`/treatments/${t.slug}`}
                    className={`bg-card rounded-xl overflow-hidden border border-border/50 hover:border-primary hover-lift group block transition-all duration-300 ${treatmentShadows[i % treatmentShadows.length]}`}
                  >
                    {t.image_url && (
                      <div className="aspect-[4/3] overflow-hidden">
                        <OptimizedImage src={t.image_url} alt={t.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                      </div>
                    )}
                    <div className="p-4">
                      <h3 className="text-sm sm:text-base font-semibold mb-1 line-clamp-1">{t.title}</h3>
                      <p className="text-primary text-xs sm:text-sm font-medium mb-1">{t.hindi}</p>
                      <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed line-clamp-2">{t.short_desc}</p>
                      <span className="inline-flex items-center gap-1 text-primary text-sm font-semibold mt-2 group-hover:gap-2 transition-all">
                        View Detail <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Process / How it works (new section) */}
      <section className="section-padding">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-12">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">How It Works</p>
            <h2>Your Treatment Journey</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">A simple, transparent process designed around your comfort.</p>
          </motion.div>
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Connecting dashed line */}
            <div className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-px border-t-2 border-dashed border-primary/30" />
            {steps.map((s, i) => (
              <motion.div key={s.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative text-center">
                <div className="relative z-10 w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary to-primary-dark text-primary-foreground flex items-center justify-center shadow-primary mb-4 ring-4 ring-background">
                  <s.icon className="w-7 h-7" strokeWidth={1.5} />
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-card text-primary text-xs font-bold flex items-center justify-center shadow border border-primary/30">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-base font-semibold mb-1.5">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-[14rem] mx-auto">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Need a Consultation — dark grid + particles */}
      <section className="relative overflow-hidden">
        <DarkCtaBg />
        <div className="container mx-auto py-14 md:py-20 text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-primary-foreground mb-3">Need a Consultation?</h2>
            <p className="text-primary-foreground/80 mb-6 max-w-lg mx-auto">
              Book an appointment with Dr. Bharti Bansal for expert diagnosis and personalized treatment.
            </p>
            <button
              onClick={() => setAppointmentOpen(true)}
              className="inline-flex items-center gap-2 bg-background text-primary px-7 py-3.5 rounded-full font-semibold hover:bg-background/90 transition-all shadow-elevated"
            >
              Book Appointment <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>

      <AppointmentDialog open={appointmentOpen} onOpenChange={setAppointmentOpen} />
    </Layout>
  );
};

export default Treatments;

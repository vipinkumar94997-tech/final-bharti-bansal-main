"use client";

import OptimizedImage from "@/components/OptimizedImage";

import { useState } from "react";
import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { Phone, Heart, Star, ChevronRight, Stethoscope, Award, Users, Clock, HelpCircle } from "lucide-react";
import Layout from "@/components/Layout";
import HeroDecor from "@/components/HeroDecor";
import DarkCtaBg from "@/components/DarkCtaBg";
import TrustBadgesStrip from "@/components/TrustBadgesStrip";
import LazyImage from "@/components/LazyImage";
import doctorImg from "@/assets/doctor.webp";
import patient1 from "@/assets/patients/patient1.webp";
import patient2 from "@/assets/patients/patient2.webp";
import patient3 from "@/assets/patients/patient3.webp";
import patient4 from "@/assets/patients/patient4.webp";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Tables } from "@/types/database";
import BeforeAfterVideoSection, { type VideoItem } from "@/components/home/BeforeAfterVideoSection";
import BeforeAfterImageSection, { type BeforeAfterItem } from "@/components/home/BeforeAfterImageSection";
import CounterSection from "@/components/home/CounterSection";
import TestimonialsSection, { type Testimonial } from "@/components/home/TestimonialsSection";
import AppointmentDialog from "@/components/AppointmentDialog";
import { useSEO } from "@/hooks/useSEO";

const features = [
  { title: "Comprehensive Diagnostics", desc: "Equipped with the latest diagnostic technologies for in-depth neurological assessments.", icon: Stethoscope,
    bg: "bg-[hsl(28_95%_94%)]", iconBg: "bg-[hsl(28_90%_82%)]", iconColor: "text-[hsl(22_85%_38%)]", border: "border-[hsl(28_85%_78%)]" },
  { title: "Patient-Centric Care", desc: "Open communication, thorough explanations, and addressing all your concerns.", icon: Heart,
    bg: "bg-[hsl(200_90%_93%)]", iconBg: "bg-[hsl(200_80%_80%)]", iconColor: "text-[hsl(205_80%_32%)]", border: "border-[hsl(200_75%_75%)]" },
  { title: "Expertise that Matters", desc: "Board-certified neurologist with 15+ years of extensive experience.", icon: Award,
    bg: "bg-[hsl(265_75%_94%)]", iconBg: "bg-[hsl(265_65%_82%)]", iconColor: "text-[hsl(265_55%_42%)]", border: "border-[hsl(265_65%_80%)]" },
];

// Treatment card colored shadows (rotated)
const treatmentShadows = [
  "shadow-[0_10px_30px_-8px_hsl(28_85%_55%/0.45)] hover:shadow-[0_18px_45px_-10px_hsl(28_85%_55%/0.6)]",
  "shadow-[0_10px_30px_-8px_hsl(205_80%_50%/0.45)] hover:shadow-[0_18px_45px_-10px_hsl(205_80%_50%/0.6)]",
  "shadow-[0_10px_30px_-8px_hsl(265_60%_55%/0.45)] hover:shadow-[0_18px_45px_-10px_hsl(265_60%_55%/0.6)]",
  "shadow-[0_10px_30px_-8px_hsl(150_65%_40%/0.45)] hover:shadow-[0_18px_45px_-10px_hsl(150_65%_40%/0.6)]",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const patientImages = [patient1, patient2, patient3, patient4];

interface IndexProps { treatments: Tables<"treatments">[]; faqs: Tables<"faqs">[]; videos: VideoItem[]; beforeAfter: BeforeAfterItem[]; testimonials: Testimonial[] }

const Index = ({ treatments, faqs, videos, beforeAfter, testimonials }: IndexProps) => {
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [patientsHovered, setPatientsHovered] = useState(false);

  useSEO({
    title: "Best Neurologist in Agra | Dr. Bharti Bansal Neuro Clinic",
    description: "Dr. Bharti Bansal — top neurologist in Agra with 15+ years of experience treating migraine, epilepsy, stroke and nerve disorders. Book your appointment today.",
    path: "/",
    keywords: "neurologist in agra, best neurologist india, migraine treatment agra, epilepsy doctor, stroke treatment, Dr Bharti Bansal",
    jsonLdId: "home-faq-ld",
    jsonLd: faqs.length > 0 ? {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
        ...((f as any).keywords?.length ? { keywords: (f as any).keywords.join(", ") } : {}),
      })),
    } : null,

  });

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[85vh] flex items-center w-full hero-gradient">
        <HeroDecor />

        <div className="container mx-auto py-16 md:py-20 flex flex-col lg:flex-row items-center gap-12 lg:gap-16 relative z-10">
          <motion.div initial={{ opacity: 1, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="flex-1 space-y-6">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary rounded-full px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
              <Stethoscope className="w-4 h-4" />
              Your neurological & mental health matter to us
            </motion.div>
            
            <h1 className="font-display !leading-[1.05] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight" style={{ color: "hsl(var(--text-hero))" }}>
              Dr. Bharti Bansal — Trusted{" "}
              <span className="relative inline-block">
                <span className="text-gradient-animated italic font-display">Neurologist</span>
                <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.8, duration: 0.6 }} className="absolute -bottom-1 left-0 w-full h-1 bg-primary/30 rounded-full origin-left" />
              </span>{" "}
              in Agra
            </h1>
            
            <p className="text-muted-foreground max-w-xl text-base sm:text-lg leading-relaxed">
              Meet <span className="font-semibold text-foreground">Dr. Bharti Bansal</span>, a distinguished neurologist committed to unraveling the complexities of the human brain and enhancing the lives of her patients.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <button onClick={() => setAppointmentOpen(true)} className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-7 py-3 rounded-full font-semibold hover:bg-primary-dark transition-all shadow-primary text-base group">
                  <Phone className="w-4 h-4 group-hover:animate-pulse" /> Book Appointment
                </button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link to="/about" aria-label="Learn more about Dr. Bharti Bansal" className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary px-7 py-3 rounded-full font-semibold hover:bg-primary hover:text-primary-foreground transition-all text-base group">
                  About Dr. Bharti Bansal <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>

            {/* Happy patients with real Indian photos */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex items-center gap-4 pt-2"
              onMouseEnter={() => setPatientsHovered(true)}
              onMouseLeave={() => setPatientsHovered(false)}
            >
              <div className="flex items-center">
                {patientImages.map((img, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      marginLeft: i === 0 ? 0 : patientsHovered ? 4 : -8,
                      scale: patientsHovered ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="w-10 h-10 rounded-full border-2 border-background overflow-hidden cursor-pointer shadow-md relative"
                    style={{ zIndex: 10 - i }}
                  >
                    <OptimizedImage src={img} alt={`Patient ${i + 1}`} sizes="40px" className="w-full h-full object-cover" />
                  </motion.div>
                ))}
              </div>
              <div className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">10,000+</span> happy patients trust us
              </div>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} className="flex-1 flex justify-center lg:justify-end">
            <div className="relative group [perspective:1200px]">
              {/* Decorative glow */}
              <div className="absolute -inset-6 bg-gradient-to-tr from-primary/20 via-primary/5 to-transparent rounded-[2.5rem] blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />

              <div
                className="relative z-10 w-[240px] h-[360px] sm:w-[315px] sm:h-[470px] md:w-[390px] md:h-[585px] lg:w-[450px] lg:h-[660px] rounded-[2rem] overflow-hidden shadow-elevated border-4 border-primary/20 transition-all duration-500 ease-out group-hover:shadow-primary [transform-style:preserve-3d] group-hover:[transform:rotateY(-8deg)_rotateX(4deg)_scale(1.02)]"
              >
                <OptimizedImage
                  src={doctorImg}
                  alt="Dr. Bharti Bansal - Best Neurologist in India"
                  priority
                  sizes="(max-width: 640px) 240px, (max-width: 768px) 315px, (max-width: 1024px) 390px, 450px"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/15 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-3 -left-3 bg-primary text-primary-foreground px-4 py-2 rounded-xl font-semibold text-sm shadow-lg z-20 flex items-center gap-2 animate-float">
                <Award className="w-4 h-4" />
                15+ Years
              </div>
              <div className="absolute -top-3 -right-3 bg-card text-foreground px-3 py-2 rounded-xl font-semibold text-sm shadow-lg border border-border z-20 flex items-center gap-2 animate-float [animation-delay:500ms] [animation-duration:4s]">
                <Star className="w-4 h-4 fill-gold text-gold" />
                10,000+ Patients
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges Marquee */}
      <TrustBadgesStrip />

      {/* Stats Bar with animated counters */}
      <CounterSection />

      {/* Features */}
      <section className="section-padding">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-12">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Why Choose Us</p>
            <h2>Serving Patients with Dedication</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={f.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className={`${f.bg} rounded-2xl p-7 shadow-card border-2 ${f.border} hover:shadow-primary transition-all group text-center hover-lift`}>
                <div className={`w-16 h-16 rounded-2xl ${f.iconBg} flex items-center justify-center mb-4 mx-auto group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
                  <f.icon className={`w-8 h-8 ${f.iconColor}`} />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">{f.title}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor Profile Card */}
      <section className="section-alt section-padding">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative bg-gradient-to-br from-[hsl(210_35%_14%)] via-[hsl(200_40%_18%)] to-[hsl(187_55%_22%)] text-primary-foreground rounded-3xl shadow-elevated border border-primary/25 overflow-hidden">
            {/* Decorative accent strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-primary-glow to-primary-dark" />
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-[hsl(265_60%_55%)]/20 blur-3xl pointer-events-none" />

            <div className="relative p-8 sm:p-10 md:p-14 flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
              <div className="relative shrink-0">
                <div className="absolute -inset-3 bg-gradient-to-tr from-primary/40 to-primary-glow/20 rounded-3xl blur-2xl opacity-80" />
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-3xl overflow-hidden shadow-elevated border-4 border-primary/40">
                  <OptimizedImage src={doctorImg} alt="Dr. Bharti Bansal" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg flex items-center gap-1.5 whitespace-nowrap">
                  <Award className="w-4 h-4" /> 15+ Years
                </div>
              </div>
              <div className="flex-1 space-y-5 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-primary-foreground/10 border border-primary-foreground/25 text-primary-foreground rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
                  <Stethoscope className="w-4 h-4" /> Best Neurologist In Agra
                </div>
                <h2 className="font-display tracking-tight text-3xl sm:text-4xl md:text-5xl text-primary-foreground">Dr. Bharti Bansal</h2>
                <p className="text-primary-foreground/80 max-w-2xl text-base sm:text-lg leading-relaxed">
                  Experience excellence in neurological care with Dr. Bharti Bansal. Known for her compassionate approach and 15+ years of expertise, she provides personalized care for a range of neurological conditions including migraine, stroke, epilepsy, Parkinson's and more.
                </p>
                <div className="flex flex-wrap items-center gap-2 justify-center lg:justify-start">
                  <span className="inline-flex items-center gap-1.5 text-sm bg-[hsl(28_95%_94%)] text-[hsl(22_80%_28%)] px-4 py-2 rounded-full font-semibold">MD Neurology</span>
                  <span className="inline-flex items-center gap-1.5 text-sm bg-[hsl(200_90%_93%)] text-[hsl(205_75%_24%)] px-4 py-2 rounded-full font-semibold">10,000+ Patients</span>
                  <span className="inline-flex items-center gap-1.5 text-sm bg-[hsl(265_75%_94%)] text-[hsl(265_55%_30%)] px-4 py-2 rounded-full font-semibold">Agra, India</span>
                  <span className="inline-flex items-center gap-1.5 text-sm bg-[hsl(145_60%_93%)] text-[hsl(150_65%_20%)] px-4 py-2 rounded-full font-semibold">4.9★ Rated</span>
                </div>
                <Link to="/about" className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-6 py-3 rounded-full font-semibold hover:bg-primary-foreground/90 transition-all mt-2">
                  Read Full Profile <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Treatments Preview */}
      <section className="section-padding">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-12">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Our Treatments</p>
            <h2>Best Neuro Doctor In India</h2>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Our neurology team offers personalized care, innovative treatments, and unwavering support.</p>
          </motion.div>

          {treatments.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {treatments.map((t, i) => (
                <motion.div key={t.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                  <Link to={`/treatments/${t.slug}`} className={`bg-card rounded-2xl overflow-hidden border-2 border-transparent hover:border-primary hover-lift group block transition-all duration-300 ${treatmentShadows[i % treatmentShadows.length]}`}>
                    {t.image_url && (
                      <LazyImage
                        wrapperClassName="aspect-[4/3]"
                        src={t.image_url}
                        alt={t.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <div className="p-4 flex flex-col gap-2">
                      <h3 className="text-sm sm:text-base font-semibold line-clamp-1">{t.title}</h3>
                      <p className="text-muted-foreground text-xs sm:text-sm line-clamp-1">{t.hindi}</p>
                      <span className="mt-1 inline-flex items-center justify-center gap-1 bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary group-hover:text-primary-foreground rounded-full px-3 py-1.5 text-xs font-semibold transition-all">
                        View Detail <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">No treatments added yet.</p>
          )}

          <div className="text-center mt-10">
            <Link to="/treatments" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:bg-primary-dark transition-all shadow-primary">
              See All Treatments <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Before & After Videos */}
      <BeforeAfterVideoSection videos={videos} />

      {/* Testimonials */}
      <TestimonialsSection reviews={testimonials} />

      {/* Before & After Images */}
      <BeforeAfterImageSection items={beforeAfter} />

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="section-alt section-padding">
          <div className="container mx-auto max-w-3xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-3">
                <HelpCircle className="w-4 h-4" />
                Got Questions?
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold">Frequently Asked Questions</h2>
              <p className="text-muted-foreground mt-3 max-w-lg mx-auto text-sm sm:text-base">Find answers to the most common questions about our neurological treatments and services.</p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
              <Accordion type="single" collapsible className="space-y-3">
                {faqs.map((faq, i) => {
                  const accents = [
                    "border-l-[hsl(187_75%_45%)]",
                    "border-l-[hsl(174_70%_38%)]",
                    "border-l-[hsl(200_75%_45%)]",
                    "border-l-[hsl(160_65%_36%)]",
                  ];
                  const accent = accents[i % accents.length];
                  return (
                    <AccordionItem
                      key={faq.id}
                      value={`faq-${i}`}
                      className={`bg-card ${accent} border-l-[5px] border-y border-r border-border/60 rounded-xl px-5 shadow-card hover:shadow-primary data-[state=open]:shadow-primary data-[state=open]:border-l-[6px] transition-all`}
                    >
                      <AccordionTrigger className="text-left font-semibold hover:no-underline hover:text-primary py-5 text-sm sm:text-base">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-foreground/70 leading-relaxed pb-5 text-sm sm:text-base">
                        {faq.answer}
                        {(faq as any).keywords?.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-border/50 flex flex-wrap gap-1.5">
                            <span className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground mr-1 self-center">Related:</span>
                            {(faq as any).keywords.map((k: string) => (
                              <span key={k} className="text-[11px] bg-primary/10 text-primary rounded-full px-2.5 py-0.5 font-medium">{k}</span>
                            ))}
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>

                  );
                })}
              </Accordion>
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="relative overflow-hidden">
        <DarkCtaBg />
        <div className="container mx-auto py-14 md:py-20 text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-primary-foreground mb-4">
              Need a Consultation?
            </h2>
            <p className="text-primary-foreground/80 mb-6 max-w-lg mx-auto">
              Take the first step towards better neurological health with Dr. Bharti Bansal.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="https://wa.me/918881843961" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-background text-primary px-6 py-3 rounded-full font-semibold hover:bg-background/90 transition-colors">
                <Phone className="w-4 h-4" /> 088818 43961
              </a>
              <button onClick={() => setAppointmentOpen(true)} className="inline-flex items-center justify-center gap-2 border-2 border-primary-foreground text-primary-foreground px-6 py-3 rounded-full font-semibold hover:bg-primary-foreground hover:text-primary transition-all">
                Book Appointment
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <AppointmentDialog open={appointmentOpen} onOpenChange={setAppointmentOpen} />
    </Layout>
  );
};

export default Index;

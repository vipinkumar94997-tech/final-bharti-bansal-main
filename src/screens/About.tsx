"use client";

import OptimizedImage from "@/components/OptimizedImage";

import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import PageHeaderBg from "@/components/PageHeaderBg";
import DarkCtaBg from "@/components/DarkCtaBg";
import AppointmentDialog from "@/components/AppointmentDialog";
import { Award, BookOpen, Users, Heart, Sparkles, GraduationCap, Stethoscope, Brain, ShieldCheck, HeartHandshake, Microscope, ArrowRight, Quote, BadgeCheck, Calendar, Star, Trophy } from "lucide-react";
import doctorImg from "@/assets/doctor.webp";
import { useSiteSettings } from "@/hooks/use-site-settings";
import { useSEO } from "@/hooks/useSEO";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const About = () => {
  const { settings } = useSiteSettings();
  const [appointmentOpen, setAppointmentOpen] = useState(false);

  useSEO({
    title: "About Dr. Bharti Bansal — Senior Neurologist in Agra",
    description: "Meet Dr. Bharti Bansal, a senior neurologist in Agra with 15+ years treating brain, nerve and movement disorders. Compassionate, evidence-based neurological care.",
    path: "/about",
    keywords: "about Dr Bharti Bansal, senior neurologist Agra, neurologist profile, brain doctor Agra",
    jsonLdId: "about-physician-jsonld",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Physician",
      name: "Dr. Bharti Bansal",
      medicalSpecialty: "Neurology",
      description: "Senior consultant neurologist in Agra with 15+ years of experience treating migraine, epilepsy, stroke, and nerve disorders.",
      url: "https://drbhartibansal1.lovable.app/about",
      image: "https://drbhartibansal1.lovable.app/assets/doctor.webp",
      telephone: "+91-8881843961",
      priceRange: "$$",
      alumniOf: [
        { "@type": "EducationalOrganization", name: "MBBS — Indian Medical College" },
        { "@type": "EducationalOrganization", name: "MD (Medicine)" },
        { "@type": "EducationalOrganization", name: "DM Neurology" },
      ],
      hasCredential: [
        { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "MBBS" },
        { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "MD (Medicine)" },
        { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "DM Neurology" },
      ],
      knowsAbout: ["Migraine", "Epilepsy", "Stroke", "Parkinson's Disease", "Vertigo", "Peripheral Neuropathy", "Headache", "Movement Disorders"],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "500",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Opposite Dr Kamlesh Tandon Nursing Home, 1/177-A, Bagh Farzana Rd, Hariparwat",
        addressLocality: "Agra",
        addressRegion: "Uttar Pradesh",
        postalCode: "282002",
        addressCountry: "IN",
      },
    },
  });

  const experienceTimeline = [
    { year: "2009", title: "MBBS Completed", desc: "Foundation in general medicine and clinical practice." },
    { year: "2013", title: "MD (Medicine)", desc: "Advanced training in internal medicine." },
    { year: "2016", title: "DM Neurology", desc: "Super-specialisation in brain and nerve disorders." },
    { year: "2017", title: "Started Consulting", desc: "Began independent neurology practice in Agra." },
    { year: "2020", title: "10,000+ Patients", desc: "Milestone crossed for treated & followed-up patients." },
    { year: "2026", title: "15+ Years Experience", desc: "Recognised as one of Agra's leading neurologists." },
  ];

  const trustBadges = [
    { icon: BadgeCheck, label: "Medical Council Registered", value: "Verified UP MCI" },
    { icon: Star, label: "Patient Rating", value: "4.9 / 5 (500+ reviews)" },
    { icon: Trophy, label: "Recognition", value: "Top Neurologist — Agra" },
    { icon: Calendar, label: "Practising Since", value: "2017 · 15+ years in medicine" },
  ];

  const title = settings.about_title || "About Dr. Bharti Bansal — Senior Neurologist in Agra";
  const subtitle = settings.about_subtitle || "One of the most trusted neurologists in India with 15+ years of expertise.";
  const heading = settings.about_heading || "Neurological Care with Compassion";
  const para1 = settings.about_para1 || "Experience excellence in neurological care with Dr. Bharti Bansal. Known for her compassionate approach and expertise, she provides personalized care to patients dealing with a range of neurological conditions.";
  const para2 = settings.about_para2 || "At her clinic, advanced treatments are combined with a human touch, ensuring both medical precision and emotional comfort. Dr. Bansal's experience and dedication make her one of the most trusted neurologists in India.";
  const stat1 = settings.about_stat1 || "15+ Years Experience";
  const stat2 = settings.about_stat2 || "10,000+ Patients";
  const stat3 = settings.about_stat3 || "Expert Diagnosis";
  const stat4 = settings.about_stat4 || "Compassionate Care";

  const credentials = [
    { icon: GraduationCap, title: "MBBS, MD (Medicine)", desc: "Trained at reputed Indian medical institutions." },
    { icon: Brain, title: "DM Neurology", desc: "Specialist in neurological disorders and treatment." },
    { icon: Award, title: "Board Certified", desc: "Recognized neurologist with 15+ years experience." },
    { icon: BookOpen, title: "Continuous Learning", desc: "Active in neurology conferences and research updates." },
  ];

  const philosophy = [
    { icon: HeartHandshake, title: "Compassion First", desc: "Every patient is treated with empathy and dignity.", bg: "bg-[hsl(187_70%_94%)]", color: "text-[hsl(187_70%_30%)]" },
    { icon: ShieldCheck, title: "Evidence-Based Care", desc: "Treatments grounded in latest medical research.", bg: "bg-[hsl(174_55%_92%)]", color: "text-[hsl(174_65%_28%)]" },
    { icon: Microscope, title: "Precision Diagnosis", desc: "Modern diagnostic tools for accurate outcomes.", bg: "bg-[hsl(200_70%_94%)]", color: "text-[hsl(200_70%_30%)]" },
    { icon: Stethoscope, title: "Personalized Plans", desc: "Treatments tailored to your unique condition.", bg: "bg-[hsl(160_55%_92%)]", color: "text-[hsl(160_60%_28%)]" },
  ];

  return (
    <Layout>
      {/* Attractive Hero */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <PageHeaderBg />
        <div className="container mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white rounded-full px-4 py-1.5 text-sm font-medium mb-3 backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            About Us
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-primary-foreground">{title}</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.2 } }} className="text-primary-foreground/70 mt-3 max-w-xl mx-auto">
            {subtitle}
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto flex flex-col lg:flex-row gap-10 lg:gap-14 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex-1 space-y-5 order-2 lg:order-1">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary">Best Neurologist In India</p>
            <h2>{heading}</h2>
            <p className="text-muted-foreground leading-relaxed">{para1}</p>
            <p className="text-muted-foreground leading-relaxed">{para2}</p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { icon: Award, label: stat1 },
                { icon: Users, label: stat2 },
                { icon: BookOpen, label: stat3 },
                { icon: Heart, label: stat4 },
              ].map((item, i) => (
                <motion.div key={item.label} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex items-center gap-3 bg-accent rounded-xl p-3">
                  <item.icon className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-sm font-medium">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex-1 flex justify-center order-1 lg:order-2">
            <div className="w-72 h-80 sm:w-80 sm:h-[26rem] md:w-96 md:h-[30rem] rounded-xl overflow-hidden shadow-elevated border-4 border-primary/20">
              <OptimizedImage src={doctorImg} alt="Dr. Bharti Bansal" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Credentials & Qualifications (new) */}
      <section className="section-alt section-padding">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-12">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Credentials</p>
            <h2>Qualifications & Expertise</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">A strong academic foundation backed by years of clinical excellence.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {credentials.map((c, i) => (
              <motion.div key={c.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-card rounded-2xl p-6 shadow-card border border-border hover:border-primary/40 hover:shadow-primary transition-all group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <c.icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-semibold mb-1.5">{c.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Philosophy / Approach (new) */}
      <section className="section-padding">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-12">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Our Approach</p>
            <h2>The Care Philosophy</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">Four principles that guide every consultation and treatment.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {philosophy.map((p, i) => (
              <motion.div key={p.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className={`${p.bg} rounded-2xl p-6 shadow-card hover:-translate-y-1 transition-all`}>
                <div className={`w-12 h-12 rounded-xl bg-background/80 flex items-center justify-center mb-3 ${p.color}`}>
                  <p.icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-semibold mb-1.5 text-foreground">{p.title}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Authority Badges (E-E-A-T) */}
      <section className="section-padding">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-10">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Trust & Authority</p>
            <h2>Verified Credentials You Can Rely On</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {trustBadges.map((b, i) => (
              <motion.div key={b.label} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-card rounded-2xl p-6 shadow-card border border-border text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
                  <b.icon className="w-6 h-6" />
                </div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">{b.label}</p>
                <p className="font-semibold text-foreground">{b.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline (E-E-A-T) */}
      <section className="section-alt section-padding">
        <div className="container mx-auto max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-12">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Journey</p>
            <h2>Experience Timeline</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">A step-by-step look at Dr. Bansal's academic and clinical journey.</p>
          </motion.div>
          <div className="relative border-l-2 border-primary/30 pl-6 sm:pl-10 space-y-8">
            {experienceTimeline.map((t, i) => (
              <motion.div key={t.year} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative">
                <div className="absolute -left-[34px] sm:-left-[50px] w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold shadow-md">
                  {i + 1}
                </div>
                <div className="bg-card rounded-2xl p-5 shadow-card border border-border">
                  <p className="text-xs font-semibold text-primary tracking-widest uppercase">{t.year}</p>
                  <h3 className="text-base font-semibold mt-1">{t.title}</h3>
                  <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{t.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pull quote section (new) */}
      <section className="section-alt section-padding">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative bg-card rounded-3xl p-10 sm:p-14 shadow-elevated border border-border">
            <Quote className="absolute top-6 left-6 w-12 h-12 text-primary/15" />
            <p className="text-xl sm:text-2xl font-heading italic text-foreground/90 leading-relaxed">
              "Behind every patient is a story — my role is to listen carefully, diagnose precisely, and treat with both science and heart."
            </p>
            <div className="mt-6 inline-flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">DB</div>
              <div className="text-left">
                <p className="font-semibold">Dr. Bharti Bansal</p>
                <p className="text-xs text-muted-foreground">Consultant Neurologist</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA — dark grid + particles */}
      <section className="relative overflow-hidden">
        <DarkCtaBg />
        <div className="container mx-auto py-14 md:py-20 text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-primary-foreground mb-3">Ready to Take the First Step?</h2>
            <p className="text-primary-foreground/80 mb-6 max-w-lg mx-auto">
              Book a consultation with Dr. Bharti Bansal and experience neurological care that puts you first.
            </p>
            <button onClick={() => setAppointmentOpen(true)} className="inline-flex items-center gap-2 bg-background text-primary px-7 py-3.5 rounded-full font-semibold hover:bg-background/90 transition-all shadow-elevated">
              Book Appointment <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>

      <AppointmentDialog open={appointmentOpen} onOpenChange={setAppointmentOpen} />
    </Layout>
  );
};

export default About;

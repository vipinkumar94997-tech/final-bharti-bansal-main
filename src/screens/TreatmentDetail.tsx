"use client";

import OptimizedImage from "@/components/OptimizedImage";

import { useEffect, useState } from "react";
import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import PageHeaderBg from "@/components/PageHeaderBg";
import DarkCtaBg from "@/components/DarkCtaBg";
import { ArrowLeft, ArrowRight, CheckCircle, AlertCircle, Brain, Award, Stethoscope, ChevronRight } from "lucide-react";
import type { Tables } from "@/types/database";
import AppointmentDialog from "@/components/AppointmentDialog";
import SuggestedBlogs from "@/components/SuggestedBlogs";
import doctorImg from "@/assets/doctor.webp";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const TreatmentDetail = ({ treatment, allTreatments }: { treatment: Tables<"treatments">; allTreatments: Tables<"treatments">[] }) => {
  const [appointmentOpen, setAppointmentOpen] = useState(false);

  // SEO meta + JSON-LD per-treatment
  useEffect(() => {
    if (!treatment) return;
    const titleStr = `${treatment.title} Treatment in Agra | Dr. Bharti Bansal`.slice(0, 60);
    const descStr = `Expert ${treatment.title} treatment by Dr. Bharti Bansal, top neurologist in Agra (15+ yrs). ${treatment.short_desc || ""}`.slice(0, 158);
    const keywords = [
      treatment.title,
      `${treatment.title} treatment`,
      `${treatment.title} treatment in Agra`,
      `best neurologist for ${treatment.title}`,
      `${treatment.title} doctor in Agra`,
      `${treatment.title} specialist`,
      treatment.hindi,
      "Dr. Bharti Bansal",
      "neurologist in Agra",
      "best neurologist Agra",
      "brain doctor Agra",
    ].filter(Boolean).join(", ");

    document.title = titleStr;
    const ensureMeta = (selector: string, attrs: Record<string, string>) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        Object.entries(attrs).forEach(([k, v]) => k !== "content" && el!.setAttribute(k, v));
        document.head.appendChild(el);
      }
      el.setAttribute("content", attrs.content);
    };
    ensureMeta('meta[name="description"]', { name: "description", content: descStr });
    ensureMeta('meta[name="keywords"]', { name: "keywords", content: keywords });
    ensureMeta('meta[property="og:title"]', { property: "og:title", content: titleStr });
    ensureMeta('meta[property="og:description"]', { property: "og:description", content: descStr });
    ensureMeta('meta[property="og:url"]', { property: "og:url", content: `https://drbhartibansal1.lovable.app/treatments/${treatment.slug}` });
    ensureMeta('meta[property="og:type"]', { property: "og:type", content: "article" });
    if (treatment.image_url) {
      ensureMeta('meta[property="og:image"]', { property: "og:image", content: treatment.image_url });
    }
    // Self-referential canonical
    let canon = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canon) {
      canon = document.createElement("link");
      canon.setAttribute("rel", "canonical");
      document.head.appendChild(canon);
    }
    canon.setAttribute("href", `https://drbhartibansal1.lovable.app/treatments/${treatment.slug}`);

    // JSON-LD MedicalCondition + breadcrumb
    const ld = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalCondition",
          name: treatment.title,
          alternateName: treatment.hindi,
          description: treatment.short_desc || treatment.full_desc,
          signOrSymptom: (treatment.symptoms || []).map((s) => ({ "@type": "MedicalSignOrSymptom", name: s })),
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://drbhartibansal1.lovable.app/" },
            { "@type": "ListItem", position: 2, name: "Treatments", item: "https://drbhartibansal1.lovable.app/treatments" },
            { "@type": "ListItem", position: 3, name: treatment.title },
          ],
        },
      ],
    };
    let script = document.getElementById("treatment-ld") as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "treatment-ld";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(ld);

    return () => {
      script?.remove();
    };
  }, [treatment]);

  const currentIndex = allTreatments.findIndex(t => t.id === treatment.id);
  const prev = currentIndex > 0 ? allTreatments[currentIndex - 1] : null;
  const next = currentIndex < allTreatments.length - 1 ? allTreatments[currentIndex + 1] : null;
  const related = allTreatments.filter(t => t.id !== treatment.id).slice(0, 4);

  return (
    <Layout>
      <section className="relative py-14 sm:py-20 overflow-hidden">
        <PageHeaderBg />
        <div className="container mx-auto relative z-10">
          <Link to="/treatments" className="inline-flex items-center gap-2 text-primary-foreground/90 text-sm font-medium mb-6 hover:gap-3 transition-all">
            <ArrowLeft className="w-4 h-4" /> Back to All Treatments
          </Link>
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="flex-1 space-y-4">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/25 text-primary-foreground rounded-full px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
                <Brain className="w-4 h-4" /> Specialized Treatment
              </div>
              <h1 className="text-primary-foreground">{treatment.title}</h1>
              <p className="text-primary-foreground/80 font-medium">{treatment.hindi}</p>
              <p className="text-primary-foreground/75 leading-relaxed max-w-xl">{treatment.full_desc}</p>
              <button onClick={() => setAppointmentOpen(true)} className="inline-flex items-center gap-2 bg-background text-primary px-6 py-3 rounded-full font-semibold hover:bg-background/90 transition-all shadow-elevated mt-2">
                Book Consultation <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
            {treatment.image_url && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="flex-1 flex justify-center">
                <div className="w-full max-w-sm rounded-2xl overflow-hidden shadow-elevated border-4 border-white/30 ring-1 ring-white/10">
                  <OptimizedImage src={treatment.image_url} alt={`${treatment.title} treatment in Agra by Dr. Bharti Bansal`} className="w-full aspect-[4/3] object-cover" />
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {treatment.symptoms && treatment.symptoms.length > 0 && (
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="bg-card rounded-xl p-6 shadow-card border border-border">
                <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary" /> Common Symptoms
                </h2>
                <ul className="space-y-3">
                  {treatment.symptoms.map((s, i) => (
                    <motion.li key={i} custom={i + 1} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex items-start gap-3">
                      <span className="mt-2 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{s}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
            {treatment.when_to_see && (
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1} className="bg-accent rounded-xl p-6 border border-primary/20">
                <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-primary" /> When to See a Doctor
                </h2>
                <p className="text-muted-foreground leading-relaxed">{treatment.when_to_see}</p>
                <button onClick={() => setAppointmentOpen(true)} className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:bg-primary-dark transition-all shadow-primary mt-5">
                  Get Expert Help <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-5">
        <div className="container mx-auto flex justify-between items-center">
          {prev ? (
            <Link to={`/treatments/${prev.slug}`} className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              <ArrowLeft className="w-4 h-4" /> <span className="hidden sm:inline">{prev.title}</span><span className="sm:hidden">Previous</span>
            </Link>
          ) : <div />}
          {next ? (
            <Link to={`/treatments/${next.slug}`} className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              <span className="hidden sm:inline">{next.title}</span><span className="sm:hidden">Next</span> <ArrowRight className="w-4 h-4" />
            </Link>
          ) : <div />}
        </div>
      </section>

      {/* CTA — dark grid + particles */}
      <section className="relative overflow-hidden">
        <DarkCtaBg />
        <div className="container mx-auto py-14 md:py-20 text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-primary-foreground mb-3">Looking for {treatment.title} Treatment?</h2>
            <p className="text-primary-foreground/80 mb-6 max-w-lg mx-auto">
              Get personalized care from Dr. Bharti Bansal — one of Agra's leading neurologists with 15+ years of experience.
            </p>
            <button onClick={() => setAppointmentOpen(true)} className="inline-flex items-center gap-2 bg-background text-primary px-7 py-3.5 rounded-full font-semibold hover:bg-background/90 transition-all shadow-elevated">
              Book Consultation <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>

      <section className="section-alt section-padding">
        <div className="container mx-auto">
          <h2 className="text-center mb-8">Other Treatments</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {related.map((t, i) => (
              <motion.div key={t.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Link to={`/treatments/${t.slug}`} className="bg-card rounded-xl overflow-hidden shadow-card border border-border hover:border-primary/30 hover:shadow-primary hover-lift group block">
                  {t.image_url && (
                    <div className="aspect-[4/3] overflow-hidden">
                      <OptimizedImage src={t.image_url} alt={t.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="text-sm sm:text-base font-semibold line-clamp-1">{t.title}</h3>
                    <p className="text-primary text-xs sm:text-sm font-medium">{t.hindi}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor Profile Card */}
      <section className="section-padding">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative bg-gradient-to-br from-[hsl(210_35%_14%)] via-[hsl(200_40%_18%)] to-[hsl(187_55%_22%)] text-primary-foreground rounded-3xl shadow-elevated border border-primary/25 overflow-hidden">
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

      <SuggestedBlogs
        keywords={[treatment.title, treatment.hindi].filter(Boolean) as string[]}
        title={`Read more about ${treatment.title}`}
      />

      <AppointmentDialog open={appointmentOpen} onOpenChange={setAppointmentOpen} />
    </Layout>
  );
};

export default TreatmentDetail;

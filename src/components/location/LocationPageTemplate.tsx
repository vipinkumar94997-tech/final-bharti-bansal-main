"use client";

import { useEffect, useMemo, useState } from "react";
import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { MapPin, Phone, Navigation, Stethoscope, ChevronRight, Star, Quote, Award, Clock, Car, Languages, ShieldCheck, CreditCard, Accessibility, Brain } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeaderBg from "@/components/PageHeaderBg";
import DarkCtaBg from "@/components/DarkCtaBg";
import DoctorAboutBlock from "./DoctorAboutBlock";
import RelatedLocationLinks from "./RelatedLocationLinks";
import SuggestedBlogs from "@/components/SuggestedBlogs";
import StructuredContent from "./StructuredContent";
import { buildLocationBody } from "./buildLocationBody";
import { dataClient } from "@/lib/browser-data";

export interface LocationPageData {
  h1_main_keyword: string;
  h2_secondary_keyword: string;
  tertiary_keywords: string[];
  area_name: string;
  landmark: string;
  pincode: string;
  distance_from_clinic: string;
  intro_content: string;
  body_content: string;
  meta_title: string;
  meta_description: string;
  focus_keywords: string;
  slug: string;
  city: { id: string; name: string; slug: string; hindi: string };
}

const conditions = [
  "Headache & Migraine",
  "Stroke Treatment",
  "Epilepsy & Seizures",
  "Parkinson's Disease",
  "Memory Loss / Dementia",
  "Vertigo & Dizziness",
  "Back & Neck Pain",
  "Nerve Disorders",
];

const LocationPageTemplate = ({ data }: { data: LocationPageData }) => {
  const [testimonials, setTestimonials] = useState<{ id: string; name: string; text: string; rating: number }[]>([]);
  const [relatedTreatments, setRelatedTreatments] = useState<{ id: string; slug: string; title: string; short_desc: string | null }[]>([]);

  const areaLabel = data.area_name || data.city.name;
  const faqs = useMemo(() => [
    {
      q: `Who is the best neurologist in ${areaLabel}?`,
      a: `Dr. Bharti Bansal is widely regarded as one of the best neurologists serving ${areaLabel}${data.area_name ? `, ${data.city.name}` : ""}, with 15+ years of experience treating migraine, epilepsy, stroke, Parkinson's and other neurological conditions.`,
    },
    {
      q: `How can patients from ${areaLabel} book an appointment?`,
      a: `Patients from ${areaLabel} can book an appointment by calling +91 88818 43961, sending a WhatsApp message, or using the online booking form on this website. Same-day appointments are often available.`,
    },
    {
      q: `What neurological conditions are treated for ${areaLabel} patients?`,
      a: `We treat headache & migraine, epilepsy & seizures, stroke, Parkinson's disease, memory loss/dementia, vertigo, nerve disorders, back & neck pain and other neurological problems for patients from ${areaLabel}.`,
    },
    {
      q: `What are the clinic timings?`,
      a: `The clinic is open Monday to Saturday, 10:00 AM to 3:00 PM and 5:00 PM to 7:00 PM. Sunday: 10:00 AM to 3:00 PM. Thursday is off. WhatsApp and phone bookings are accepted anytime.`,
    },
    {
      q: `What are the consultation fees for ${areaLabel} patients?`,
      a: `Consultation fees are transparent and affordable. Exact amount is shared over WhatsApp/phone at the time of booking. Follow-up visits within a defined window are charged at a discounted rate.`,
    },
    {
      q: `Is health insurance / cashless accepted?`,
      a: `Reimbursement-based insurance claims are supported — we provide proper prescriptions, receipts and medical summary needed for claims. For cashless empanelment, please confirm your TPA/insurer over WhatsApp before visiting.`,
    },
    {
      q: `Can I consult Dr. Bharti Bansal in Hindi?`,
      a: `Yes. Consultations are available in both Hindi and English so ${areaLabel} patients and family members can comfortably discuss symptoms, understand diagnosis and treatment plan.`,
    },
    {
      q: `Is the clinic wheelchair accessible for elderly / stroke patients?`,
      a: `Yes. The clinic has ground-floor accessibility, wheelchair-friendly entry and attendant support for elderly, post-stroke and mobility-limited patients coming from ${areaLabel}.`,
    },
  ], [areaLabel, data.area_name, data.city.name]);

  useEffect(() => {
    dataClient
      .from("testimonials")
      .select("id, name, text, rating")
      .eq("is_active", true)
      .order("display_order")
      .limit(3)
      .then(({ data }) => data && setTestimonials(data as any));

    dataClient
      .from("treatments")
      .select("id, slug, title, short_desc")
      .eq("is_active", true)
      .order("display_order")
      .limit(6)
      .then(({ data }) => data && setRelatedTreatments(data as any));
  }, []);

  useEffect(() => {
    const title = (data.meta_title || `${data.h1_main_keyword} | Dr. Bharti Bansal`).slice(0, 60);
    const desc = (data.meta_description || data.intro_content).slice(0, 158);
    const url = `https://drbhartibansal1.lovable.app/locations/${data.city.slug}/${data.slug}`;
    document.title = title;

    const setMeta = (selector: string, attrName: "name" | "property", attrValue: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el) { el = document.createElement("meta"); el.setAttribute(attrName, attrValue); document.head.appendChild(el); }
      el.setAttribute("content", content);
    };
    setMeta('meta[name="description"]', "name", "description", desc);
    if (data.focus_keywords) setMeta('meta[name="keywords"]', "name", "keywords", data.focus_keywords);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", desc);
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[property="og:type"]', "property", "og:type", "website");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", desc);

    let canon = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canon) { canon = document.createElement("link"); canon.setAttribute("rel", "canonical"); document.head.appendChild(canon); }
    canon.setAttribute("href", url);

    const ldId = "location-jsonld";
    document.getElementById(ldId)?.remove();
    const ld = document.createElement("script");
    ld.id = ldId;
    ld.type = "application/ld+json";
    ld.text = JSON.stringify([
      {
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        name: `Dr. Bharti Bansal — ${data.h1_main_keyword}`,
        areaServed: { "@type": "Place", name: `${data.area_name || data.city.name}, ${data.city.name}` },
        medicalSpecialty: "Neurology",
        telephone: "+91-8881843961",
        address: { "@type": "PostalAddress", addressLocality: data.city.name, addressRegion: "UP", postalCode: data.pincode, addressCountry: "IN" },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://drbhartibansal1.lovable.app/" },
          { "@type": "ListItem", position: 2, name: data.city.name, item: `https://drbhartibansal1.lovable.app/locations/${data.city.slug}` },
          { "@type": "ListItem", position: 3, name: data.h1_main_keyword, item: `https://drbhartibansal1.lovable.app/locations/${data.city.slug}/${data.slug}` },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ]);
    document.head.appendChild(ld);
    return () => { document.getElementById(ldId)?.remove(); };
  }, [data, faqs]);

  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden text-primary-foreground">
        <PageHeaderBg />
        <div className="container mx-auto py-16 md:py-24 relative z-10">
          <nav className="flex items-center gap-2 text-xs text-primary-foreground/70 mb-4">
            <Link to="/" className="hover:text-primary-foreground">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to={`/locations/${data.city.slug}`} className="hover:text-primary-foreground">{data.city.name}</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary-foreground">{data.area_name || data.h1_main_keyword}</span>
          </nav>
          {data.area_name && (
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 border border-primary-foreground/20 rounded-full px-3 py-1 text-xs font-medium mb-4 backdrop-blur-sm">
              <MapPin className="w-3.5 h-3.5" /> {data.area_name}, {data.city.name}{data.pincode ? ` — ${data.pincode}` : ""}
            </div>
          )}
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold mb-4 leading-tight">
            {data.h1_main_keyword}
          </h1>
          {data.h2_secondary_keyword && (
            <p className="text-lg md:text-xl text-gold font-medium mb-4">{data.h2_secondary_keyword}</p>
          )}
          <p className="text-primary-foreground/85 max-w-2xl text-base sm:text-lg leading-relaxed">
            {data.intro_content}
          </p>
          <div className="flex flex-wrap gap-3 mt-7">
            <a href="tel:+918881843961" className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-5 py-2.5 rounded-full font-semibold hover:opacity-90 transition-opacity">
              <Phone className="w-4 h-4" /> Call 088818 43961
            </a>
            <Link to="/contact" className="inline-flex items-center gap-2 border-2 border-primary-foreground/60 px-5 py-2.5 rounded-full font-semibold hover:bg-primary-foreground/10 transition-colors">
              <Navigation className="w-4 h-4" /> Get Directions
            </Link>
          </div>
        </div>
      </section>

      {/* H2 + BODY CONTENT — structured with headings, lists, KW map, AEO/GEO */}
      <section className="section-padding">
        <div className="container mx-auto max-w-4xl">
          {data.h2_secondary_keyword && (
            <h2 className="font-display text-2xl md:text-3xl font-semibold mb-6 flex items-center gap-2">
              <span className="inline-block w-1.5 h-7 rounded-full bg-primary" />
              {data.h2_secondary_keyword}
            </h2>
          )}
          <StructuredContent content={buildLocationBody(data)} />
          {data.tertiary_keywords?.length > 0 && (
            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Keyword Focus</p>
              <div className="flex flex-wrap gap-2">
                {data.tertiary_keywords.map((k) => (
                  <span key={k} className="text-xs bg-accent text-primary border border-primary/15 px-3 py-1 rounded-full font-medium">
                    {k}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* DOCTOR ABOUT + QUALIFICATIONS */}
      <div className="section-alt">
        <DoctorAboutBlock areaName={data.area_name} />
      </div>

      {/* CONDITIONS TREATED */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Conditions Treated</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold">Neurological care for {data.area_name || data.city.name} residents</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {conditions.map((c, i) => {
              const palettes = [
                "bg-[hsl(187_70%_94%)] border-[hsl(187_60%_82%)]",
                "bg-[hsl(174_55%_92%)] border-[hsl(174_50%_78%)]",
                "bg-[hsl(200_70%_94%)] border-[hsl(200_60%_82%)]",
                "bg-[hsl(160_60%_92%)] border-[hsl(160_55%_78%)]",
              ];
              return (
                <motion.div
                  key={c}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className={`${palettes[i % 4]} rounded-xl p-5 border-2 hover:shadow-primary transition-all hover-lift`}
                >
                  <Stethoscope className="w-6 h-6 text-primary mb-2" />
                  <h3 className="text-sm font-semibold">{c}</h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section-alt section-padding">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Why {areaLabel}</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold">
              Why {areaLabel} patients choose Dr. Bharti Bansal
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Award, title: "15+ years experience", desc: "DM Neurology trained specialist treating thousands of patients across UP." },
              { icon: Brain, title: "Modern diagnostics", desc: "EEG, NCV/EMG, MRI referrals and evidence-based protocols under one roof." },
              { icon: Car, title: `Easy access from ${areaLabel}`, desc: `Well-connected clinic${data.distance_from_clinic ? ` — approx ${data.distance_from_clinic} away` : ""}, ground-floor entry, parking available.` },
              { icon: Clock, title: "Flexible timings", desc: "Morning & evening OPD, same-day appointments and WhatsApp bookings." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-card rounded-2xl p-6 border border-border shadow-card hover:shadow-primary hover-lift"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold mb-1.5">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMON PROBLEMS */}
      <section className="section-padding">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-8">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Common Concerns</p>
            <h2 className="font-display text-2xl md:text-3xl font-semibold">
              Common neurological problems in {areaLabel}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {[
              { t: "Chronic headache & migraine", d: "Frequent one-sided headaches, nausea, screen-triggered pain — evaluated with detailed history and treated with modern preventive therapy." },
              { t: "Stroke warning signs", d: "Sudden weakness, slurred speech, facial droop — needs urgent neurology review. Golden-hour treatment saves brain tissue." },
              { t: "Seizures & epilepsy", d: "Episodes of blackout, jerks or unusual behaviour — EEG evaluation and long-term epilepsy control plans available." },
              { t: "Memory loss in elderly", d: "Forgetfulness, disorientation, mood changes in seniors — dementia workup and family counselling." },
              { t: "Vertigo & dizziness", d: "Spinning sensation, imbalance, ear-related giddiness — vestibular assessment and physiotherapy guidance." },
              { t: "Back / neck pain with nerve symptoms", d: "Radiating pain, tingling, numbness in limbs — nerve conduction study and non-surgical management." },
            ].map((item, i) => (
              <details key={i} className="group bg-card rounded-xl border border-border p-4 open:shadow-card">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-3 font-semibold text-sm">
                  <span>{item.t}</span>
                  <ChevronRight className="w-4 h-4 text-primary transition-transform group-open:rotate-90 shrink-0" />
                </summary>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.d}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO REACH + INSURANCE */}
      <section className="section-alt section-padding">
        <div className="container mx-auto max-w-6xl grid md:grid-cols-2 gap-6">
          <div className="bg-card rounded-3xl p-7 border border-border shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Navigation className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-semibold">How to reach from {areaLabel}</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
              {data.landmark && <li>• <strong className="text-foreground">Landmark:</strong> {data.landmark}</li>}
              {data.distance_from_clinic && <li>• <strong className="text-foreground">Distance:</strong> approx {data.distance_from_clinic} from {areaLabel}</li>}
              {data.pincode && <li>• <strong className="text-foreground">Pincode:</strong> {data.pincode}</li>}
              <li>• <strong className="text-foreground">Parking:</strong> On-site & street parking available near clinic entrance.</li>
              <li>• <strong className="text-foreground">Public transport:</strong> Autos and cabs (Ola/Uber) easily available from {areaLabel}.</li>
            </ul>
            <a href="https://wa.me/918881843961?text=I%20need%20directions%20to%20the%20clinic" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-primary hover:underline">
              <Phone className="w-4 h-4" /> WhatsApp for live directions
            </a>
          </div>
          <div className="bg-card rounded-3xl p-7 border border-border shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-semibold">Insurance & payment</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
              <li className="flex gap-2"><CreditCard className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Cash, UPI, card and net-banking accepted.</li>
              <li className="flex gap-2"><ShieldCheck className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Reimbursement-based insurance supported — proper prescription, receipt & summary provided.</li>
              <li className="flex gap-2"><Languages className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Consultations available in Hindi & English.</li>
              <li className="flex gap-2"><Accessibility className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Wheelchair friendly, elderly & post-stroke patient support.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* RELATED TREATMENTS */}
      {relatedTreatments.length > 0 && (
        <section className="section-padding">
          <div className="container mx-auto">
            <div className="text-center mb-10">
              <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Treatments</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold">
                Related treatments available for {areaLabel} patients
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedTreatments.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    to={`/treatments/${t.slug}`}
                    className="block h-full bg-card rounded-2xl p-6 border border-border shadow-card hover:shadow-primary hover-lift transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                      <Stethoscope className="w-5 h-5" />
                    </div>
                    <h3 className="font-semibold mb-1.5">{t.title}</h3>
                    {t.short_desc && (
                      <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{t.short_desc}</p>
                    )}
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-3">
                      View {t.title} details <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="section-alt section-padding">
          <div className="container mx-auto">
            <div className="text-center mb-10">
              <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Patient Stories</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold">What our patients say</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {testimonials.map((t, idx) => {
                const palettes = [
                  { from: "hsl(28 95% 94%)", to: "hsl(35 100% 88%)", accent: "hsl(22 85% 45%)", shadow: "hsla(28,95%,55%,0.35)" },
                  { from: "hsl(200 95% 95%)", to: "hsl(210 95% 90%)", accent: "hsl(210 85% 45%)", shadow: "hsla(210,90%,55%,0.35)" },
                  { from: "hsl(270 80% 95%)", to: "hsl(285 85% 90%)", accent: "hsl(275 70% 50%)", shadow: "hsla(275,75%,60%,0.35)" },
                ];
                const p = palettes[idx % palettes.length];
                return (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative rounded-3xl p-7 border-2 border-white/60 transition-all hover:-translate-y-1"
                    style={{
                      background: `linear-gradient(135deg, ${p.from}, ${p.to})`,
                      boxShadow: `0 20px 40px -15px ${p.shadow}, 0 8px 16px -8px ${p.shadow}`,
                    }}
                  >
                    <div
                      className="absolute -top-4 left-6 w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
                      style={{ background: p.accent }}
                    >
                      <Quote className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex gap-0.5 mb-3 mt-4">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                      ))}
                    </div>
                    <p className="text-[15px] text-foreground/85 mb-5 leading-relaxed italic">"{t.text}"</p>
                    <div className="flex items-center gap-3 pt-4 border-t border-white/50">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                        style={{ background: p.accent }}
                      >
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold" style={{ color: p.accent }}>{t.name}</p>
                        <p className="text-[11px] text-foreground/60">Verified Patient</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* LOCATION INFO */}
      {data.landmark && (
        <section className="section-padding">
          <div className="container mx-auto max-w-3xl bg-card rounded-3xl p-8 shadow-card border border-border">
            <div className="flex items-start gap-4">
              <MapPin className="w-7 h-7 text-primary shrink-0" />
              <div>
                <h3 className="font-display text-xl font-semibold mb-1">Convenient location for {data.area_name} patients</h3>
                <p className="text-sm text-muted-foreground">
                  {data.landmark}. Easy parking, same-day appointments often available.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAQs — area specific */}
      <section className="section-alt section-padding">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-8">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">FAQs</p>
            <h2 className="font-display text-2xl md:text-3xl font-semibold">
              {areaLabel} patients frequently ask
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => {
              const barColors = [
                "bg-[hsl(187_75%_45%)]",
                "bg-[hsl(174_70%_38%)]",
                "bg-[hsl(200_75%_45%)]",
                "bg-[hsl(160_65%_36%)]",
              ];
              const barColor = barColors[i % barColors.length];
              return (
                <details
                  key={i}
                  className="group relative bg-card rounded-2xl border border-border shadow-card open:shadow-primary transition-shadow overflow-hidden"
                >
                  <div className={`absolute left-0 top-3 bottom-3 w-1.5 rounded-full ${barColor}`} />
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 p-5 pl-6 font-semibold text-foreground">
                    <span>{f.q}</span>
                    <ChevronRight className="w-5 h-5 text-primary transition-transform group-open:rotate-90 shrink-0" />
                  </summary>
                  <div className="px-5 pb-5 pl-6 -mt-1 text-sm text-muted-foreground leading-relaxed">
                    {f.a}
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      {/* RELATED LOCATIONS — internal linking */}
      <RelatedLocationLinks
        citySlug={data.city.slug}
        cityId={data.city.id}
        cityName={data.city.name}
        currentSlug={data.slug}
      />

      {/* SUGGESTED BLOGS — internal blog linking */}
      <SuggestedBlogs
        keywords={[data.h1_main_keyword, data.h2_secondary_keyword, ...(data.tertiary_keywords || [])]}
        title={`Helpful reads for ${areaLabel} patients`}
      />

      {/* DARK CTA */}
      <section className="relative overflow-hidden">
        <DarkCtaBg />
        <div className="container mx-auto py-14 md:py-20 text-center relative z-10">
          <h2 className="text-primary-foreground font-display text-3xl md:text-4xl font-semibold mb-3">
            Book your appointment{data.area_name ? ` from ${data.area_name}` : ""}
          </h2>
          <p className="text-primary-foreground/80 mb-6 max-w-lg mx-auto">Quick consultation with the {data.h1_main_keyword}. WhatsApp or call us today.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="https://wa.me/918881843961" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-background text-primary px-6 py-3 rounded-full font-semibold">
              <Phone className="w-4 h-4" /> WhatsApp Now
            </a>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 border-2 border-primary-foreground text-primary-foreground px-6 py-3 rounded-full font-semibold hover:bg-primary-foreground hover:text-primary transition-all">
              Book Appointment
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default LocationPageTemplate;

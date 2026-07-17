"use client";

import OptimizedImage from "@/components/OptimizedImage";

import { useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation, ChevronRight, Stethoscope, Award, CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeaderBg from "@/components/PageHeaderBg";
import DarkCtaBg from "@/components/DarkCtaBg";
import doctorImg from "@/assets/doctor.webp";

const AREAS: Record<string, { name: string; hindi: string; distance: string; landmark: string; pincode: string }> = {
  "sanjay-place": { name: "Sanjay Place", hindi: "संजय पैलेस", distance: "2.5 km", landmark: "Central business district", pincode: "282002" },
  "kamla-nagar": { name: "Kamla Nagar", hindi: "कमला नगर", distance: "3 km", landmark: "Near MG Road", pincode: "282005" },
  "dayalbagh": { name: "Dayalbagh", hindi: "दयालबाग", distance: "5 km", landmark: "Near Dayalbagh Educational Institute", pincode: "282005" },
  "tajganj": { name: "Tajganj", hindi: "ताजगंज", distance: "4 km", landmark: "Near Taj Mahal", pincode: "282001" },
  "sikandra": { name: "Sikandra", hindi: "सिकंदरा", distance: "8 km", landmark: "Near Akbar's Tomb", pincode: "282007" },
  "khandari": { name: "Khandari", hindi: "खंदारी", distance: "3.5 km", landmark: "Near Agra University", pincode: "282002" },
  "shahganj": { name: "Shahganj", hindi: "शाहगंज", distance: "4 km", landmark: "Old Agra area", pincode: "282010" },
  "mg-road": { name: "MG Road", hindi: "एम जी रोड", distance: "2 km", landmark: "Main commercial street", pincode: "282002" },
  "civil-lines": { name: "Civil Lines", hindi: "सिविल लाइन्स", distance: "2.8 km", landmark: "Administrative area", pincode: "282002" },
  "fatehabad-road": { name: "Fatehabad Road", hindi: "फतेहाबाद रोड", distance: "5 km", landmark: "Hotel district", pincode: "282001" },
};

const conditions = [
  "Headache & Migraine", "Stroke Treatment", "Epilepsy", "Parkinson's Disease",
  "Memory Loss / Dementia", "Vertigo & Dizziness", "Back & Neck Pain", "Nerve Disorders",
];

const AreaLanding = ({ area }: { area: string }) => {
  const info = AREAS[area];

  useEffect(() => {
    if (!info) return;
    const title = `Best Neurologist in ${info.name}, Agra | Dr. Bharti Bansal`.slice(0, 60);
    const desc = `Looking for the best neurologist near ${info.name}, Agra? Dr. Bharti Bansal (MD Neurology, 15+ yrs) treats headache, stroke, epilepsy & more. Book now.`.slice(0, 158);
    const url = `https://drbhartibansal1.lovable.app/neurologist-in/${area}`;
    document.title = title;

    const setMeta = (selector: string, attrName: "name" | "property", attrValue: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el) { el = document.createElement("meta"); el.setAttribute(attrName, attrValue); document.head.appendChild(el); }
      el.setAttribute("content", content);
    };
    setMeta('meta[name="description"]', "name", "description", desc);
    setMeta('meta[name="keywords"]', "name", "keywords", `neurologist in ${info.name}, neurologist near ${info.name} Agra, best neuro doctor ${info.name}, brain specialist ${info.pincode}, ${info.hindi} न्यूरोलॉजिस्ट`);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", desc);
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[property="og:type"]', "property", "og:type", "website");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", desc);

    let canon = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canon) { canon = document.createElement("link"); canon.setAttribute("rel", "canonical"); document.head.appendChild(canon); }
    canon.setAttribute("href", url);

    const ldId = "area-jsonld";
    document.getElementById(ldId)?.remove();
    const ld = document.createElement("script");
    ld.id = ldId;
    ld.type = "application/ld+json";
    ld.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      name: `Dr. Bharti Bansal - Neurologist (serving ${info.name})`,
      areaServed: { "@type": "Place", name: `${info.name}, Agra, Uttar Pradesh ${info.pincode}` },
      medicalSpecialty: "Neurology",
      telephone: "+91-8881843961",
      address: { "@type": "PostalAddress", addressLocality: "Agra", addressRegion: "UP", addressCountry: "IN" },
    });
    document.head.appendChild(ld);

    return () => { document.getElementById(ldId)?.remove(); };
  }, [info, area]);

  return (
    <Layout>
      <section className="relative overflow-hidden text-primary-foreground">
        <PageHeaderBg />
        <div className="container mx-auto py-16 md:py-20 relative z-10">
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 border border-primary-foreground/20 rounded-full px-3 py-1 text-xs font-medium mb-4 backdrop-blur-sm">
            <MapPin className="w-3.5 h-3.5" /> {info.name}, Agra — {info.pincode}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold mb-3">
            Best Neurologist Near <span className="text-gold">{info.name}</span>
          </h1>
          <p className="text-primary-foreground/80 max-w-2xl text-base sm:text-lg">
            Dr. Bharti Bansal — Trusted neuro care for {info.name} ({info.hindi}) residents. MD Neurology with 15+ years of experience treating 10,000+ patients.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href="tel:+918881843961" className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-5 py-2.5 rounded-full font-semibold hover:opacity-90">
              <Phone className="w-4 h-4" /> Call 088818 43961
            </a>
            <Link to="/contact" className="inline-flex items-center gap-2 border-2 border-primary-foreground/60 px-5 py-2.5 rounded-full font-semibold hover:bg-primary-foreground/10">
              <Navigation className="w-4 h-4" /> Get Directions
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Your Trusted Neurologist</p>
            <h2 className="mb-4">Why patients from {info.name} choose Dr. Bharti Bansal</h2>
            <p className="text-muted-foreground mb-5">
              Residents of {info.name} ({info.landmark}) regularly visit our clinic for advanced neurological consultation. Convenient access, modern diagnostic facilities, and personalized care under one roof.
            </p>
            <ul className="space-y-3">
              {[
                "MD Neurology — Board Certified Specialist",
                "15+ Years treating brain & nerve disorders",
                `Easy access from ${info.name}`,
                "Same-day appointments available",
                "Hindi & English consultation",
              ].map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground/80">{p}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl blur-2xl" />
            <div className="relative rounded-3xl overflow-hidden shadow-elevated border-4 border-primary/15 aspect-[4/5] max-w-md mx-auto">
              <OptimizedImage src={doctorImg} alt={`Best neurologist near ${info.name} Agra - Dr. Bharti Bansal`} className="w-full h-full object-cover" loading="lazy" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-alt section-padding">
        <div className="container mx-auto">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Conditions Treated</p>
            <h2>Neurological care for {info.name} residents</h2>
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
                <div key={c} className={`${palettes[i % 4]} rounded-xl p-5 border-2 hover:shadow-primary transition-all hover-lift`}>
                  <Stethoscope className="w-6 h-6 text-primary mb-2" />
                  <h3 className="text-sm font-semibold">{c}</h3>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Link to="/treatments" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              See all treatments <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto grid md:grid-cols-3 gap-5 max-w-4xl">
          {[
            { icon: MapPin, title: "Clinic Address", text: "Dr. Bharti Bansal Neuro Clinic, Agra" },
            { icon: Clock, title: "Timings", text: "Mon - Sat: 10 AM - 7 PM" },
            { icon: Award, title: "Experience", text: "15+ years, 10,000+ patients" },
          ].map((b) => (
            <div key={b.title} className="bg-card rounded-2xl p-6 shadow-card border border-border text-center">
              <b.icon className="w-7 h-7 text-primary mx-auto mb-2" />
              <h3 className="font-semibold mb-1">{b.title}</h3>
              <p className="text-sm text-muted-foreground">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden">
        <DarkCtaBg />
        <div className="container mx-auto py-14 md:py-20 text-center relative z-10">
          <h2 className="text-primary-foreground mb-3">Book your appointment from {info.name}</h2>
          <p className="text-primary-foreground/80 mb-6 max-w-lg mx-auto">Quick consultation, expert care. WhatsApp or call us today.</p>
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

export default AreaLanding;
export { AREAS };

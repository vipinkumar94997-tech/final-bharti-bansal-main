"use client";

import { useEffect, useState } from "react";
import { Link, useParams, Navigate } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { MapPin, ChevronRight, Phone } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeaderBg from "@/components/PageHeaderBg";
import DarkCtaBg from "@/components/DarkCtaBg";
import DoctorAboutBlock from "@/components/location/DoctorAboutBlock";
import { dataClient } from "@/lib/browser-data";

export interface CityRow { id: string; name: string; slug: string; hindi: string; hero_intro: string; meta_title: string; meta_description: string; }
export interface PageRow { id: string; slug: string; h1_main_keyword: string; h2_secondary_keyword: string; area_name: string; intro_content: string; pincode: string; distance_from_clinic: string; }

const CityHub = ({ initialCity = null, initialPages = [] }: { initialCity?: CityRow | null; initialPages?: PageRow[] }) => {
  const { city: citySlug } = useParams<{ city: string }>();
  const [city, setCity] = useState<CityRow | null>(initialCity);
  const [pages, setPages] = useState<PageRow[]>(initialPages);
  const [loading, setLoading] = useState(!initialCity);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (initialCity?.slug === citySlug) return;
    if (!citySlug) return;
    (async () => {
      const { data: cityRow } = await (dataClient as any)
        .from("seo_cities").select("*").eq("slug", citySlug).eq("is_active", true).maybeSingle();
      if (!cityRow) { setNotFound(true); setLoading(false); return; }
      setCity(cityRow);

      const { data: pageRows } = await (dataClient as any)
        .from("seo_area_pages").select("*").eq("city_id", cityRow.id).eq("is_active", true).order("display_order");
      setPages(pageRows || []);
      setLoading(false);
    })();
  }, [citySlug, initialCity]);

  useEffect(() => {
    if (!city) return;
    const title = (city.meta_title || `Best Neurologist in ${city.name} | Dr. Bharti Bansal`).slice(0, 60);
    const desc = (city.meta_description || `Top neurologist for ${city.name} — MD Neurology, 15+ years. Expert brain & nerve care.`).slice(0, 158);
    const url = `https://drbhartibansal1.lovable.app/locations/${city.slug}`;
    document.title = title;
    const setMeta = (selector: string, attrName: "name" | "property", attrValue: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el) { el = document.createElement("meta"); el.setAttribute(attrName, attrValue); document.head.appendChild(el); }
      el.setAttribute("content", content);
    };
    setMeta('meta[name="description"]', "name", "description", desc);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", desc);
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[property="og:type"]', "property", "og:type", "website");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", desc);

    let canon = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canon) { canon = document.createElement("link"); canon.setAttribute("rel", "canonical"); document.head.appendChild(canon); }
    canon.setAttribute("href", url);
  }, [city]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" /></div>;
  if (notFound || !city) return <Navigate to="/" replace />;

  return (
    <Layout>
      <section className="relative overflow-hidden text-primary-foreground">
        <PageHeaderBg />
        <div className="container mx-auto py-16 md:py-24 relative z-10">
          <nav className="flex items-center gap-2 text-xs text-primary-foreground/70 mb-4">
            <Link to="/" className="hover:text-primary-foreground">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span>{city.name}</span>
          </nav>
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 border border-primary-foreground/20 rounded-full px-3 py-1 text-xs font-medium mb-4 backdrop-blur-sm">
            <MapPin className="w-3.5 h-3.5" /> {city.name} {city.hindi && `• ${city.hindi}`}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold mb-4">
            Best Neurologist in <span className="text-gold">{city.name}</span>
          </h1>
          <p className="text-primary-foreground/85 max-w-2xl text-base sm:text-lg leading-relaxed">
            {city.hero_intro || `Trusted neurological care for ${city.name} patients. Dr. Bharti Bansal — MD Neurology with 15+ years of expertise.`}
          </p>
        </div>
      </section>

      {pages.length > 0 && (
        <section className="section-padding">
          <div className="container mx-auto">
            <div className="text-center mb-10">
              <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Areas We Serve</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold">Neurologist near you in {city.name}</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {pages.map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
                  <Link to={`/locations/${city.slug}/${p.slug}`} className="block bg-card rounded-2xl p-6 shadow-card border border-border hover:shadow-elevated hover:border-primary/30 transition-all hover-lift h-full">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-base leading-tight">{p.h1_main_keyword}</h3>
                        {p.area_name && <p className="text-xs text-muted-foreground mt-1">{p.area_name}{p.distance_from_clinic ? ` • ${p.distance_from_clinic} away` : ""}</p>}
                      </div>
                    </div>
                    <p className="text-sm text-foreground/70 line-clamp-2">{p.intro_content}</p>
                    <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">View details <ChevronRight className="w-3 h-3" /></div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {pages.length === 0 && (
        <section className="section-padding">
          <div className="container mx-auto text-center py-10">
            <p className="text-muted-foreground">Area pages for {city.name} are being added soon. Please call us directly for consultation.</p>
          </div>
        </section>
      )}

      <div className="section-alt">
        <DoctorAboutBlock areaName={city.name} />
      </div>

      <section className="relative overflow-hidden">
        <DarkCtaBg />
        <div className="container mx-auto py-14 md:py-20 text-center relative z-10">
          <h2 className="text-primary-foreground font-display text-3xl md:text-4xl font-semibold mb-3">Need a neurologist in {city.name}?</h2>
          <p className="text-primary-foreground/80 mb-6">Call now or send a WhatsApp message — we'll respond quickly.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="tel:+918881843961" className="inline-flex items-center justify-center gap-2 bg-background text-primary px-6 py-3 rounded-full font-semibold">
              <Phone className="w-4 h-4" /> Call Now
            </a>
            <a href="https://wa.me/918881843961" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 border-2 border-primary-foreground text-primary-foreground px-6 py-3 rounded-full font-semibold hover:bg-primary-foreground hover:text-primary transition-all">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CityHub;

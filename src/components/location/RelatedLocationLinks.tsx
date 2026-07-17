"use client";

import { useEffect, useState } from "react";
import { Link } from "@/lib/router-compat";
import { MapPin, ChevronRight } from "lucide-react";
import { dataClient } from "@/lib/browser-data";

interface Props { citySlug: string; cityId: string; cityName: string; currentSlug: string; }

const RelatedLocationLinks = ({ citySlug, cityId, cityName, currentSlug }: Props) => {
  const [pages, setPages] = useState<{ slug: string; h1_main_keyword: string; area_name: string }[]>([]);
  const [otherCities, setOtherCities] = useState<{ slug: string; name: string }[]>([]);

  useEffect(() => {
    (async () => {
      const { data: sibling } = await dataClient
        .from("seo_area_pages")
        .select("slug, h1_main_keyword, area_name")
        .eq("city_id", cityId)
        .eq("is_active", true)
        .neq("slug", currentSlug)
        .order("display_order")
        .limit(8);
      setPages((sibling as any) || []);

      const { data: cities } = await dataClient
        .from("seo_cities")
        .select("slug, name")
        .eq("is_active", true)
        .neq("slug", citySlug)
        .order("display_order");
      setOtherCities((cities as any) || []);
    })();
  }, [cityId, citySlug, currentSlug]);

  return (
    <section className="section-padding bg-accent/30">
      <div className="container mx-auto max-w-5xl">
        {pages.length > 0 && (
          <>
            <div className="mb-6">
              <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-1">Related Areas</p>
              <h2 className="font-display text-2xl md:text-3xl font-semibold">
                More neurology pages in {cityName}
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
              {pages.map((p) => (
                <Link
                  key={p.slug}
                  to={`/locations/${citySlug}/${p.slug}`}
                  className="bg-card border border-border rounded-xl p-4 hover:border-primary/40 hover:shadow-card transition-all group"
                >
                  <MapPin className="w-4 h-4 text-primary mb-2" />
                  <p className="text-sm font-semibold leading-tight group-hover:text-primary transition-colors">
                    {p.h1_main_keyword}
                  </p>
                  {p.area_name && <p className="text-xs text-muted-foreground mt-1">{p.area_name}</p>}
                </Link>
              ))}
            </div>
          </>
        )}

        {otherCities.length > 0 && (
          <>
            <div className="mb-4">
              <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-1">Other Cities We Serve</p>
              <h3 className="font-display text-xl font-semibold">Neurologist services across nearby cities</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {otherCities.map((c) => (
                <Link
                  key={c.slug}
                  to={`/locations/${c.slug}`}
                  className="inline-flex items-center gap-1 text-sm bg-card border border-border hover:bg-primary hover:text-primary-foreground px-4 py-2 rounded-full transition-colors"
                >
                  Best Neurologist in {c.name}
                  <ChevronRight className="w-3 h-3" />
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default RelatedLocationLinks;

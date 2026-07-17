"use client";

import { useState } from "react";
import { Link } from "@/lib/router-compat";
import { MapPin, ChevronRight } from "lucide-react";
import { useSiteData } from "@/contexts/SiteDataContext";

interface City { id: string; name: string; slug: string; hindi: string; }
interface AreaPage { id: string; slug: string; h1_main_keyword: string; area_name: string; city_id: string; }

const FooterCityTabs = () => {
  const { cities, areaPages: pages } = useSiteData();
  const [activeCity, setActiveCity] = useState<string>(() => cities[0]?.slug ?? "");

  if (cities.length === 0) return null;

  const activeCityId = cities.find((c) => c.slug === activeCity)?.id;
  const activePages = pages.filter((p) => p.city_id === activeCityId);

  return (
    <div className="border-t border-background/10 mt-12 pt-8">
      <h4 className="font-semibold text-sm text-background mb-4 uppercase tracking-wider">
        Neurologist Serving These Areas
      </h4>

      {/* City tabs */}
      <div className="flex flex-wrap gap-2 mb-5">
        {cities.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCity(c.slug)}
            className={`text-xs px-4 py-2 rounded-full font-medium border transition-colors inline-flex items-center gap-1.5 ${
              activeCity === c.slug
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-background/5 text-background/80 border-background/15 hover:bg-background/10"
            }`}
          >
            <MapPin className="w-3 h-3" /> {c.name}
          </button>
        ))}
      </div>

      {/* Area page chips */}
      {activePages.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {activePages.map((p) => (
            <Link
              key={p.id}
              to={`/locations/${activeCity}/${p.slug}`}
              className="text-xs bg-background/5 hover:bg-primary hover:text-primary-foreground border border-background/10 px-3 py-1.5 rounded-full transition-colors inline-flex items-center gap-1"
            >
              {p.h1_main_keyword}
              <ChevronRight className="w-3 h-3 opacity-60" />
            </Link>
          ))}
          <Link
            to={`/locations/${activeCity}`}
            className="text-xs bg-primary/20 hover:bg-primary text-primary-foreground border border-primary/30 px-3 py-1.5 rounded-full transition-colors inline-flex items-center gap-1 font-semibold"
          >
            View all {cities.find((c) => c.slug === activeCity)?.name} pages
            <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
      ) : (
        <p className="text-xs text-background/50">Pages for this city coming soon.</p>
      )}
    </div>
  );
};

export default FooterCityTabs;

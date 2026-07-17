import type { Metadata } from "next";
import type { ReactNode } from "react";
import { cache } from "react";

import { createDataServerClient } from "@/lib/server-data";
import { absoluteUrl, createMetadata, JsonLd } from "@/lib/seo";

type Props = { children: ReactNode; params: Promise<{ city: string; slug: string }> };

const getArea = cache(async (citySlug: string, slug: string) => {
  const dataClient = await createDataServerClient();
  const { data: city } = await dataClient.from("seo_cities").select("id, name").eq("slug", citySlug).eq("is_active", true).maybeSingle();
  if (!city) return null;
  const { data } = await dataClient.from("seo_area_pages").select("area_name, h1_main_keyword, meta_title, meta_description, focus_keywords, pincode, updated_at").eq("city_id", city.id).eq("slug", slug).eq("is_active", true).maybeSingle();
  return data ? { ...data, cityName: city.name } : null;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city, slug } = await params;
  const area = await getArea(city, slug);
  const name = area?.area_name || slug.replace(/-/g, " ");
  return createMetadata({ title: area?.meta_title || `Best Neurologist near ${name} | Dr. Bharti Bansal`, description: area?.meta_description || `Expert neurological care near ${name} from Dr. Bharti Bansal.`, path: `/locations/${city}/${slug}`, keywords: area?.focus_keywords || undefined });
}

export default async function Layout({ children, params }: Props) {
  const { city, slug } = await params;
  const area = await getArea(city, slug);
  return <>{area && <JsonLd data={{ "@context": "https://schema.org", "@type": "MedicalBusiness", name: area.h1_main_keyword, url: absoluteUrl(`/locations/${city}/${slug}`), areaServed: { "@type": "Place", name: `${area.area_name || slug}, ${area.cityName}`, postalCode: area.pincode || undefined }, medicalSpecialty: "Neurology", telephone: "+91-8881843961" }} />}{children}</>;
}

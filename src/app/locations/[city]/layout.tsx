import type { Metadata } from "next";
import type { ReactNode } from "react";
import { cache } from "react";

import { createDataServerClient } from "@/lib/server-data";
import { absoluteUrl, createMetadata, JsonLd } from "@/lib/seo";

type Props = { children: ReactNode; params: Promise<{ city: string }> };

const getCity = cache(async (slug: string) => {
  const dataClient = await createDataServerClient();
  const { data } = await dataClient.from("seo_cities").select("name, slug, state, meta_title, meta_description").eq("slug", slug).eq("is_active", true).maybeSingle();
  return data;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params;
  const city = await getCity(slug);
  const name = city?.name || slug.replace(/-/g, " ");
  return createMetadata({ title: city?.meta_title || `Best Neurologist in ${name} | Dr. Bharti Bansal`, description: city?.meta_description || `Expert neurological consultation and treatment for patients in ${name} from Dr. Bharti Bansal.`, path: `/locations/${slug}` });
}

export default async function Layout({ children, params }: Props) {
  const { city: slug } = await params;
  const city = await getCity(slug);
  return <>{city && <JsonLd data={{ "@context": "https://schema.org", "@type": "MedicalBusiness", name: `Dr. Bharti Bansal — Neurologist serving ${city.name}`, url: absoluteUrl(`/locations/${slug}`), areaServed: { "@type": "City", name: city.name, containedInPlace: city.state || "Uttar Pradesh" }, medicalSpecialty: "Neurology", telephone: "+91-8881843961" }} />}{children}</>;
}

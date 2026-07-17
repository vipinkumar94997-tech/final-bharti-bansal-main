import type { Metadata } from "next";
import type { ReactNode } from "react";
import { cache } from "react";

import { createDataServerClient } from "@/lib/server-data";
import { absoluteUrl, createMetadata, JsonLd, SITE_NAME } from "@/lib/seo";

type Props = { children: ReactNode; params: Promise<{ slug: string }> };

const getTreatment = cache(async (slug: string) => {
  const dataClient = await createDataServerClient();
  const { data } = await dataClient.from("treatments").select("title, short_desc, image_url, slug, updated_at").eq("slug", slug).eq("is_active", true).maybeSingle();
  return data;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const treatment = await getTreatment(slug);
  if (!treatment) return createMetadata({ title: "Neurological Treatment | Dr. Bharti Bansal", description: "Expert neurological treatment from Dr. Bharti Bansal in Agra.", path: `/treatments/${slug}` });
  return createMetadata({ title: `${treatment.title} Treatment in Agra | Dr. Bharti Bansal`, description: treatment.short_desc.slice(0, 158), path: `/treatments/${slug}`, image: treatment.image_url });
}

export default async function Layout({ children, params }: Props) {
  const { slug } = await params;
  const treatment = await getTreatment(slug);
  return <>{treatment && <JsonLd data={{ "@context": "https://schema.org", "@type": "MedicalWebPage", name: treatment.title, description: treatment.short_desc, url: absoluteUrl(`/treatments/${slug}`), dateModified: treatment.updated_at, about: { "@type": "MedicalCondition", name: treatment.title }, provider: { "@type": "Physician", name: "Dr. Bharti Bansal", worksFor: { "@type": "MedicalClinic", name: SITE_NAME } } }} />}{children}</>;
}

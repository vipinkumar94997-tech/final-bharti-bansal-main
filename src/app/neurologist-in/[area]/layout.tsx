import type { Metadata } from "next";
import type { ReactNode } from "react";

import { absoluteUrl, createMetadata, JsonLd, LOCAL_AREAS } from "@/lib/seo";

type Props = { children: ReactNode; params: Promise<{ area: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { area: slug } = await params;
  const area = LOCAL_AREAS[slug];
  const name = area?.name || slug.replace(/-/g, " ");
  return createMetadata({ title: `Best Neurologist in ${name}, Agra | Dr. Bharti Bansal`.slice(0, 60), description: `Looking for the best neurologist near ${name}, Agra? Dr. Bharti Bansal treats headache, stroke, epilepsy and other neurological disorders.`, path: `/neurologist-in/${slug}`, keywords: `neurologist in ${name}, neurologist near ${name} Agra, best neuro doctor ${name}` });
}

export default async function Layout({ children, params }: Props) {
  const { area: slug } = await params;
  const area = LOCAL_AREAS[slug];
  return <>{area && <JsonLd data={{ "@context": "https://schema.org", "@type": "MedicalBusiness", name: `Dr. Bharti Bansal — Neurologist serving ${area.name}`, url: absoluteUrl(`/neurologist-in/${slug}`), areaServed: { "@type": "Place", name: `${area.name}, Agra`, postalCode: area.pincode }, medicalSpecialty: "Neurology", telephone: "+91-8881843961" }} />}{children}</>;
}

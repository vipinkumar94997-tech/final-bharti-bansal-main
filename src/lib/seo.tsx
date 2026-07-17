import type { Metadata } from "next";

export const SITE_NAME = "Dr. Bharti Bansal Neuro Clinic";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://drbhartibansal1.lovable.app").replace(/\/$/, "");
export const DEFAULT_DESCRIPTION =
  "Dr. Bharti Bansal is a leading neurologist in Agra with 15+ years of experience treating migraine, epilepsy, stroke and nerve disorders.";

export function absoluteUrl(path = "/") {
  return new URL(path, `${SITE_URL}/`).toString();
}

export function createMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  image,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string | string[];
  type?: "website" | "article";
  image?: string | null;
}): Metadata {
  const canonical = absoluteUrl(path);
  const previewImage = image ? absoluteUrl(image) : absoluteUrl("/og-image.svg");

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: "en_IN",
      type,
      images: [{ url: previewImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [previewImage],
    },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> | Array<Record<string, unknown>> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const LOCAL_AREAS: Record<string, { name: string; pincode: string }> = {
  "sanjay-place": { name: "Sanjay Place", pincode: "282002" },
  "kamla-nagar": { name: "Kamla Nagar", pincode: "282005" },
  dayalbagh: { name: "Dayalbagh", pincode: "282005" },
  tajganj: { name: "Tajganj", pincode: "282001" },
  sikandra: { name: "Sikandra", pincode: "282007" },
  khandari: { name: "Khandari", pincode: "282002" },
  shahganj: { name: "Shahganj", pincode: "282010" },
  "mg-road": { name: "MG Road", pincode: "282002" },
  "civil-lines": { name: "Civil Lines", pincode: "282002" },
  "fatehabad-road": { name: "Fatehabad Road", pincode: "282001" },
};

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { unstable_cache } from "next/cache";
import { Fraunces, Poppins } from "next/font/google";

import "./globals.css";
import Providers from "./providers";
import { createMetadata, DEFAULT_DESCRIPTION, JsonLd, SITE_NAME, SITE_URL } from "@/lib/seo";
import { createDataServerClient } from "@/lib/server-data";
import { getSession } from "@/lib/auth";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-fraunces",
});

const getLayoutSiteData = unstable_cache(async () => {
  const dataClient = await createDataServerClient();
  const [settingsResult, citiesResult, areaPagesResult] = await Promise.all([
    dataClient.from("site_settings").select("key, value"),
    dataClient.from("seo_cities").select("id, name, slug, hindi").eq("is_active", true).order("display_order"),
    dataClient.from("seo_area_pages").select("id, slug, h1_main_keyword, area_name, city_id").eq("is_active", true).order("display_order"),
  ]);
  return {
    settings: Object.fromEntries((settingsResult.data ?? []).map(({ key, value }) => [key, value ?? ""])),
    cities: citiesResult.data ?? [],
    areaPages: areaPagesResult.data ?? [],
  };
}, ["root-layout-site-data"], { revalidate: 300, tags: ["site-data"] });

export const metadata: Metadata = {
  ...createMetadata({
    title: "Best Neurologist in Agra | Dr. Bharti Bansal Neuro Clinic",
    description: "Dr. Bharti Bansal — top neurologist in Agra with 15+ years of experience treating migraine, epilepsy, stroke and nerve disorders. Book your appointment today.",
    path: "/",
    keywords: "neurologist in agra, best neurologist india, migraine treatment agra, epilepsy doctor, stroke treatment, Dr Bharti Bansal",
  }),
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Best Neurologist in Agra | Dr. Bharti Bansal Neuro Clinic",
    template: "%s | Dr. Bharti Bansal",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Dr. Bharti Bansal" }],
  creator: "Dr. Bharti Bansal",
  publisher: SITE_NAME,
  category: "Healthcare",
  icons: { icon: "/favicon.ico", shortcut: "/favicon.ico" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const [siteData, initialUser] = await Promise.all([getLayoutSiteData(), getSession()]);
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${fraunces.variable}`}>
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": ["MedicalClinic", "Physician"],
              "@id": `${SITE_URL}/#clinic`,
              name: SITE_NAME,
              url: SITE_URL,
              telephone: "+91-8881843961",
              medicalSpecialty: "Neurology",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Agra",
                addressRegion: "Uttar Pradesh",
                addressCountry: "IN",
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              name: SITE_NAME,
              url: SITE_URL,
              inLanguage: "en-IN",
            },
          ]}
        />
        <Providers siteData={siteData} initialUser={initialUser}>{children}</Providers>
      </body>
    </html>
  );
}

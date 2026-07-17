import LocationPageTemplate, { type LocationPageData } from "@/components/location/LocationPageTemplate";
import { createDataServerClient } from "@/lib/server-data";
import { notFound } from "next/navigation";

export default async function Page({ params }: { params: Promise<{ city: string; slug: string }> }) {
  const { city: citySlug, slug } = await params;
  const dataClient = await createDataServerClient();
  const { data: city } = await dataClient.from("seo_cities").select("id, name, slug, hindi").eq("slug", citySlug).eq("is_active", true).maybeSingle();
  if (!city) notFound();
  const { data: area } = await dataClient.from("seo_area_pages").select("*").eq("city_id", city.id).eq("slug", slug).eq("is_active", true).maybeSingle();
  if (!area) notFound();
  return <LocationPageTemplate data={{ ...area, city } as LocationPageData} />;
}

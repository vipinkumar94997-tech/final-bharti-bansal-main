import CityHub from "@/screens/CityHub";
import { createDataServerClient } from "@/lib/server-data";
import { notFound } from "next/navigation";

export default async function Page({ params }: { params: Promise<{ city: string }> }) {
  const { city: citySlug } = await params;
  const dataClient = await createDataServerClient();
  const { data: city } = await dataClient.from("seo_cities").select("*").eq("slug", citySlug).eq("is_active", true).maybeSingle();
  if (!city) notFound();
  const { data: pages } = await dataClient.from("seo_area_pages").select("*").eq("city_id", city.id).eq("is_active", true).order("display_order");
  return <CityHub initialCity={city} initialPages={pages ?? []} />;
}

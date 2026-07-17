import Gallery from "@/screens/Gallery";
import { createDataServerClient } from "@/lib/server-data";

export default async function Page() {
  const dataClient = await createDataServerClient();
  const { data } = await dataClient.from("gallery").select("*").eq("is_active", true).order("display_order");
  return <Gallery images={data ?? []} />;
}

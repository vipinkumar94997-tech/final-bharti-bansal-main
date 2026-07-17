import Reviews from "@/screens/Reviews";
import { createDataServerClient } from "@/lib/server-data";

export default async function Page() {
  const dataClient = await createDataServerClient();
  const { data } = await dataClient.from("testimonials").select("*").eq("is_active", true).order("display_order");
  return <Reviews reviews={data ?? []} />;
}

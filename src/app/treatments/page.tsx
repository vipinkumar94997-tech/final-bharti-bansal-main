import Treatments from "@/screens/Treatments";
import { createDataServerClient } from "@/lib/server-data";

export default async function Page() {
  const dataClient = await createDataServerClient();
  const { data } = await dataClient.from("treatments").select("*").eq("is_active", true).order("display_order");
  return <Treatments treatments={data ?? []} />;
}

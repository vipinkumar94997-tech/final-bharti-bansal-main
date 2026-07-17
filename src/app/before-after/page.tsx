import BeforeAfter from "@/screens/BeforeAfter";
import { createDataServerClient } from "@/lib/server-data";

export default async function Page() {
  const dataClient = await createDataServerClient();
  const { data } = await dataClient.from("before_after_videos").select("*").eq("is_active", true).order("display_order").order("created_at");
  return <BeforeAfter videos={data ?? []} />;
}

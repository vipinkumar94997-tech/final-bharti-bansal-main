import Blogs from "@/screens/Blogs";
import { createDataServerClient } from "@/lib/server-data";

export default async function Page() {
  const dataClient = await createDataServerClient();
  const { data } = await dataClient.from("blogs").select("*").eq("is_published", true).order("published_at", { ascending: false });
  return <Blogs blogs={data ?? []} />;
}

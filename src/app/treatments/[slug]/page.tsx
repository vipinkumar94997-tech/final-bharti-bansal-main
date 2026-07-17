import TreatmentDetail from "@/screens/TreatmentDetail";
import { createDataServerClient } from "@/lib/server-data";
import { notFound } from "next/navigation";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dataClient = await createDataServerClient();
  const [treatment, all] = await Promise.all([
    dataClient.from("treatments").select("*").eq("slug", slug).eq("is_active", true).maybeSingle(),
    dataClient.from("treatments").select("*").eq("is_active", true).order("display_order"),
  ]);
  if (!treatment.data) notFound();
  return <TreatmentDetail treatment={treatment.data} allTreatments={all.data ?? []} />;
}

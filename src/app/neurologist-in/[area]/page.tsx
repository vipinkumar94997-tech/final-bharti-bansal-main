import AreaLanding from "@/screens/AreaLanding";
import { LOCAL_AREAS } from "@/lib/seo";
import { notFound } from "next/navigation";

export default async function Page({ params }: { params: Promise<{ area: string }> }) {
  const { area } = await params;
  if (!LOCAL_AREAS[area]) notFound();
  return <AreaLanding area={area} />;
}

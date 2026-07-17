import Index from "@/screens/Index";
import { createDataServerClient } from "@/lib/server-data";

export default async function Page() {
  const dataClient = await createDataServerClient();
  const [treatments, faqs, videos, beforeAfter, testimonials] = await Promise.all([
    dataClient.from("treatments").select("*").eq("is_active", true).order("display_order").limit(12),
    dataClient.from("faqs").select("*").eq("is_active", true).order("display_order"),
    dataClient.from("before_after_videos").select("*").eq("is_active", true).order("display_order").order("created_at"),
    dataClient.from("before_after").select("id,before_image_url,after_image_url,caption,display_order").eq("is_active", true).order("display_order").limit(4),
    dataClient.from("testimonials").select("id,name,text,rating,image_url").eq("is_active", true).order("display_order").limit(6),
  ]);
  return <Index treatments={treatments.data ?? []} faqs={faqs.data ?? []} videos={videos.data ?? []} beforeAfter={beforeAfter.data ?? []} testimonials={testimonials.data ?? []} />;
}

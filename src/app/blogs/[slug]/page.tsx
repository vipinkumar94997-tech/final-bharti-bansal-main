import BlogDetail, { type Blog } from "@/screens/BlogDetail";
import { createDataServerClient } from "@/lib/server-data";
import { notFound } from "next/navigation";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dataClient = await createDataServerClient();
  const [blogResult, relatedResult] = await Promise.all([
    dataClient.from("blogs").select("*").eq("slug", slug).eq("is_published", true).maybeSingle(),
    dataClient.from("blogs").select("*").eq("is_published", true).order("published_at", { ascending: false }).limit(6),
  ]);
  if (!blogResult.data) notFound();
  const related = ((relatedResult.data ?? []) as Blog[]).filter((item) => item.slug !== slug).slice(0, 3);
  return <BlogDetail blog={blogResult.data as Blog} relatedBlogs={related} />;
}

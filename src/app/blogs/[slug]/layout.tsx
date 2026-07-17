import type { Metadata } from "next";
import type { ReactNode } from "react";
import { cache } from "react";

import { createDataServerClient } from "@/lib/server-data";
import { absoluteUrl, createMetadata, JsonLd, SITE_NAME } from "@/lib/seo";

type Props = { children: ReactNode; params: Promise<{ slug: string }> };

const getBlog = cache(async (slug: string) => {
  const dataClient = await createDataServerClient();
  const { data } = await dataClient.from("blogs").select("title, excerpt, image_url, published_at, updated_at, slug").eq("slug", slug).eq("is_published", true).maybeSingle();
  return data;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) return createMetadata({ title: "Article | Dr. Bharti Bansal Neuro Clinic", description: "Health article from Dr. Bharti Bansal, neurologist in Agra.", path: `/blogs/${slug}` });
  return createMetadata({ title: `${blog.title} | Dr. Bharti Bansal`.slice(0, 60), description: (blog.excerpt || "Health article from Dr. Bharti Bansal, neurologist in Agra.").slice(0, 158), path: `/blogs/${slug}`, type: "article", image: blog.image_url });
}

export default async function Layout({ children, params }: Props) {
  const { slug } = await params;
  const blog = await getBlog(slug);
  return <>{blog && <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: blog.title, description: blog.excerpt, image: blog.image_url || undefined, datePublished: blog.published_at || undefined, dateModified: blog.updated_at, mainEntityOfPage: absoluteUrl(`/blogs/${slug}`), author: { "@type": "Person", name: "Dr. Bharti Bansal" }, publisher: { "@type": "MedicalClinic", name: SITE_NAME } }} />}{children}</>;
}

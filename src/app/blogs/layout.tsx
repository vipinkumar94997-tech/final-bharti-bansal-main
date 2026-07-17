import type { Metadata } from "next";
import type { ReactNode } from "react";

import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Health Articles & Neurology Blog | Dr. Bharti Bansal",
  description: "Expert articles on migraine, nerve disorders, brain health and lifestyle tips by Dr. Bharti Bansal, leading neurologist in Agra.",
  path: "/blogs",
  keywords: "neurology blog, migraine articles, brain health tips, nerve disorder articles",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}


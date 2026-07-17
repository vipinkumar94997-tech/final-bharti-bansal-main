import type { Metadata } from "next";
import type { ReactNode } from "react";

import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Patient Recovery Stories — Before & After | Dr. Bharti Bansal",
  description: "Real patient recovery testimonials and before-and-after stories from Dr. Bharti Bansal Neuro Clinic in Agra.",
  path: "/before-after",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}


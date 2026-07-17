import type { Metadata } from "next";
import type { ReactNode } from "react";

import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Patient Reviews & Testimonials | Dr. Bharti Bansal Neurologist Agra",
  description: "Read verified patient reviews and real recovery stories for Dr. Bharti Bansal, a highly rated neurologist in Agra.",
  path: "/reviews",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}


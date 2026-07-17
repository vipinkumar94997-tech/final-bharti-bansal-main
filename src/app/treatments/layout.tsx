import type { Metadata } from "next";
import type { ReactNode } from "react";

import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Neurological Treatments in Agra | Dr. Bharti Bansal",
  description: "Comprehensive neurological treatments in Agra: migraine, epilepsy, stroke, Parkinson's, nerve and spine care by Dr. Bharti Bansal.",
  path: "/treatments",
  keywords: "neurology treatments Agra, migraine, epilepsy, stroke care, Parkinson treatment Agra",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}


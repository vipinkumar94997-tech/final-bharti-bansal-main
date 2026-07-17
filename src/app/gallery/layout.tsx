import type { Metadata } from "next";
import type { ReactNode } from "react";

import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Clinic Gallery — Dr. Bharti Bansal Neuro Clinic, Agra",
  description: "A look inside Dr. Bharti Bansal Neuro Clinic in Agra — modern facilities, patient care moments and clinic ambience.",
  path: "/gallery",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}


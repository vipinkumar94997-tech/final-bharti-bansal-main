import type { Metadata } from "next";
import type { ReactNode } from "react";

import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About Dr. Bharti Bansal — Senior Neurologist in Agra",
  description:
    "Meet Dr. Bharti Bansal, a senior neurologist in Agra with 15+ years treating brain, nerve and movement disorders. Compassionate, evidence-based neurological care.",
  path: "/about",
  keywords:
    "about Dr Bharti Bansal, senior neurologist Agra, neurologist profile, brain doctor Agra",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}

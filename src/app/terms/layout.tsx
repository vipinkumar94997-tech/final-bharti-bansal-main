import type { Metadata } from "next";
import type { ReactNode } from "react";

import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Terms and Conditions | Dr. Bharti Bansal Neuro Clinic",
  description: "Read the terms and conditions governing use of the Dr. Bharti Bansal Neuro Clinic website and services.",
  path: "/terms",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}


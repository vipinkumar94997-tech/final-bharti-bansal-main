import type { Metadata } from "next";
import type { ReactNode } from "react";

import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy | Dr. Bharti Bansal Neuro Clinic",
  description: "Read the privacy policy for Dr. Bharti Bansal Neuro Clinic, including how personal and appointment information is handled.",
  path: "/privacy-policy",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}


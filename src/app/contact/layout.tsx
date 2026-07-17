import type { Metadata } from "next";
import type { ReactNode } from "react";

import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contact Dr. Bharti Bansal Neuro Clinic in Agra",
  description: "Visit, call or message Dr. Bharti Bansal Neuro Clinic in Agra. Phone, WhatsApp, clinic address, hours and contact form for appointments.",
  path: "/contact",
  keywords: "Dr Bharti Bansal contact, neurologist Agra phone, clinic address Agra",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}


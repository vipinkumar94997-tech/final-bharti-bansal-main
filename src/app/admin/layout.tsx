import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Admin | Dr. Bharti Bansal Neuro Clinic" },
  robots: { index: false, follow: false, noarchive: true },
};

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return children;
}

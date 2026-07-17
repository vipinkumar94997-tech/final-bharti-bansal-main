"use client";

import type { ReactNode } from "react";

import LiveActivityNotifier from "@/components/LiveActivityNotifier";
import ScrollToTop from "@/components/ScrollToTop";
import TrackingCodeInjector from "@/components/TrackingCodeInjector";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import type { User } from "@/contexts/AuthContext";
import { SiteDataProvider, type FooterAreaPage, type FooterCity } from "@/contexts/SiteDataContext";

export default function Providers({ children, siteData, initialUser }: { children: ReactNode; siteData: { settings: Record<string, string>; cities: FooterCity[]; areaPages: FooterAreaPage[] }; initialUser: User | null }) {
  return (
    <AuthProvider initialUser={initialUser}>
      <SiteDataProvider value={siteData}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <ScrollToTop />
          <TrackingCodeInjector />
          <LiveActivityNotifier />
          {children}
        </TooltipProvider>
      </SiteDataProvider>
    </AuthProvider>
  );
}

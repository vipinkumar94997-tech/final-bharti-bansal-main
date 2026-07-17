"use client";

import { useSiteData } from "@/contexts/SiteDataContext";

export const useSiteSettings = () => {
  const { settings } = useSiteData();
  return { settings, loading: false };
};

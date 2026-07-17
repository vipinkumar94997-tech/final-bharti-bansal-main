"use client";

import { createContext, useContext, type ReactNode } from "react";

export interface FooterCity { id: string; name: string; slug: string; hindi: string | null }
export interface FooterAreaPage { id: string; slug: string; h1_main_keyword: string; area_name: string; city_id: string }
interface SiteData { settings: Record<string, string>; cities: FooterCity[]; areaPages: FooterAreaPage[] }

const SiteDataContext = createContext<SiteData>({ settings: {}, cities: [], areaPages: [] });

export function SiteDataProvider({ value, children }: { value: SiteData; children: ReactNode }) {
  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

export function useSiteData() { return useContext(SiteDataContext); }

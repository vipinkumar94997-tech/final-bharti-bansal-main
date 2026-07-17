export const tableModels = {
  appointments: "appointment", audit_logs: "auditLog", before_after: "beforeAfter", before_after_videos: "beforeAfterVideo",
  blogs: "blog", contact_leads: "contactLead", faqs: "faq", gallery: "galleryItem", media_assets: "mediaAsset",
  seo_area_pages: "seoAreaPage", seo_cities: "seoCity", seo_settings: "seoSetting", site_settings: "siteSetting",
  testimonials: "testimonial", treatments: "treatment", users: "user",
} as const;
export type TableName = keyof typeof tableModels;

const camel = (key: string) => key.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
const snake = (key: string) => key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
export function toDb(value: unknown): any { if (Array.isArray(value)) return value.map(toDb); if (value && typeof value === "object" && !(value instanceof Date)) return Object.fromEntries(Object.entries(value).map(([key, item]) => [camel(key), toDb(item)])); return value; }
export function fromDb(value: unknown): any { if (value instanceof Date) return value.toISOString(); if (Array.isArray(value)) return value.map(fromDb); if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [snake(key), fromDb(item)])); return value; }

export interface DataQuery { table: TableName; action: "read" | "insert" | "update" | "delete" | "upsert"; payload?: any; conflict?: string; columns?: string; filters: { op: "eq" | "neq" | "gte" | "in"; field: string; value: any }[]; orders: { field: string; ascending: boolean }[]; limit?: number; one?: boolean; maybe?: boolean; count?: boolean; head?: boolean; }

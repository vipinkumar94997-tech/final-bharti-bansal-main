import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { executeDataQuery } from "@/lib/data-engine";
import type { DataQuery } from "@/lib/data-shape";
import { revalidateTag } from "next/cache";
export async function POST(request: Request) { try { const query = await request.json() as DataQuery; const publicTables = new Set(["before_after", "before_after_videos", "blogs", "faqs", "gallery", "seo_area_pages", "seo_cities", "seo_settings", "site_settings", "testimonials", "treatments"]); if ((query.action !== "read" || !publicTables.has(query.table)) && (await getSession())?.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 }); const data = await executeDataQuery(query); if (query.action !== "read") revalidateTag("site-data"); return NextResponse.json({ data }); } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Request failed" }, { status: 400 }); } }

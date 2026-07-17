import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

export async function GET(request: NextRequest) {
  if ((await getSession())?.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const target = request.nextUrl.searchParams.get("url");
  if (!target) return NextResponse.json({ error: "Image URL is required" }, { status: 400 });
  try {
    const url = new URL(target);
    if (!/^https?:$/.test(url.protocol)) throw new Error("Invalid image URL");
    const hostname = url.hostname.toLowerCase();
    if (hostname === "localhost" || hostname === "::1" || hostname.endsWith(".local") || /^127\./.test(hostname) || /^10\./.test(hostname) || /^192\.168\./.test(hostname) || /^169\.254\./.test(hostname) || /^172\.(1[6-9]|2\d|3[01])\./.test(hostname)) {
      return NextResponse.json({ error: "Private network URLs are not allowed" }, { status: 400 });
    }
    const upstream = await fetch(url, { headers: { accept: "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8" } });
    if (!upstream.ok) return NextResponse.json({ error: `Unable to fetch image (${upstream.status})` }, { status: upstream.status });
    const contentType = upstream.headers.get("content-type") || "";
    if (!contentType.startsWith("image/")) return NextResponse.json({ error: "URL did not return an image" }, { status: 415 });
    const body = await upstream.arrayBuffer();
    if (body.byteLength > 10 * 1024 * 1024) return NextResponse.json({ error: "Remote image is too large" }, { status: 413 });
    return new Response(body, { headers: { "Content-Type": contentType, "Cache-Control": "public, max-age=3600" } });
  } catch { return NextResponse.json({ error: "Invalid image URL" }, { status: 400 }); }
}

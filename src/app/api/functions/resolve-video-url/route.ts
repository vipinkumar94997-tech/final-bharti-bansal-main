import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

export async function POST(request: Request) {
  if ((await getSession())?.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { url } = await request.json();
  if (typeof url !== "string" || !/^https?:\/\//i.test(url)) return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
  return NextResponse.json({ resolvedUrl: url, url });
}

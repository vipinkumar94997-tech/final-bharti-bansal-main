import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

export async function POST(request: Request) {
  if ((await getSession())?.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const form = await request.formData();
  const file = form.get("file");
  const requested = String(form.get("path") || "upload.bin").replace(/\\/g, "/").split("/").filter((part) => part && part !== "..").join("/");
  if (!(file instanceof File) || !requested) return NextResponse.json({ error: "Invalid upload" }, { status: 400 });
  if (!file.type.startsWith("image/")) return NextResponse.json({ error: "Only image uploads are supported" }, { status: 415 });
  if (file.size > 10 * 1024 * 1024) return NextResponse.json({ error: "Image must be 10 MB or smaller" }, { status: 413 });
  const root = path.resolve(process.cwd(), process.env.UPLOAD_DIR || "public/uploads");
  const destination = path.resolve(root, requested);
  if (!destination.startsWith(`${root}${path.sep}`)) return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, Buffer.from(await file.arrayBuffer()));
  return NextResponse.json({ path: requested, publicUrl: `/uploads/${requested}` });
}

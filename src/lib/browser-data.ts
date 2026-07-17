"use client";
import { createQueryClient } from "@/lib/query-builder";
const queries = createQueryClient(async (query) => { const response = await fetch("/api/data", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(query) }); const result = await response.json(); if (!response.ok) throw new Error(result.error || "Request failed"); return result.data; });
export const dataClient = {
  ...queries,
  auth: { async getUser() { const response = await fetch("/api/auth/session"); const result = await response.json(); return { data: { user: result.user } }; } },
  functions: { async invoke(name: string, options: { body: any }) { const response = await fetch(`/api/functions/${name}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(options.body) }); const data = await response.json(); return { data, error: response.ok ? null : new Error(data.error || "Function failed") }; } },
  storage: { from(_bucket: string) { return {
    async upload(path: string, file: Blob, _options?: any) { const body = new FormData(); body.set("file", file); body.set("path", path); const response = await fetch("/api/uploads", { method: "POST", body }); const data = await response.json(); return { data, error: response.ok ? null : new Error(data.error || "Upload failed") }; },
    getPublicUrl(path: string) { return { data: { publicUrl: `/uploads/${path.replace(/^\/+/, "")}` } }; },
  }; } },
};

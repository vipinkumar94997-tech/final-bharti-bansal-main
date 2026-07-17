"use client";

import { useEffect, useState } from "react";
import { dataClient } from "@/lib/browser-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Save, Loader2, Globe, Search, Tag, Link2 } from "lucide-react";

const pages = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/treatments", label: "Treatments" },
  { path: "/blogs", label: "Blogs" },
  { path: "/reviews", label: "Reviews" },
  { path: "/gallery", label: "Gallery" },
  { path: "/before-after", label: "Videos" },
  { path: "/contact", label: "Contact" },
];

interface SEOData {
  meta_title: string;
  meta_description: string;
  og_title: string;
  og_description: string;
  og_image: string;
  internal_links: string;
  external_links: string;
  jsonld_schema: string;
  robots_meta: string;
  focus_keywords: string;
  canonical_url: string;
}

const empty: SEOData = { meta_title: "", meta_description: "", og_title: "", og_description: "", og_image: "", internal_links: "", external_links: "", jsonld_schema: "", robots_meta: "index, follow", focus_keywords: "", canonical_url: "" };

const AdminSEO = () => {
  const [activePage, setActivePage] = useState("/");
  const [data, setData] = useState<Record<string, SEOData>>({});
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const { data: rows } = await dataClient.from("seo_settings").select("*");
      const map: Record<string, SEOData> = {};
      if (rows) {
        rows.forEach((r: any) => {
          map[r.page_path] = {
            meta_title: r.meta_title || "",
            meta_description: r.meta_description || "",
            og_title: r.og_title || "",
            og_description: r.og_description || "",
            og_image: r.og_image || "",
            internal_links: r.internal_links || "",
            external_links: r.external_links || "",
            jsonld_schema: r.jsonld_schema || "",
            robots_meta: r.robots_meta || "index, follow",
            focus_keywords: r.focus_keywords || "",
            canonical_url: r.canonical_url || "",
          };
        });
      }
      setData(map);
      setLoading(false);
    };
    fetch();
  }, []);

  const current = data[activePage] || { ...empty };

  const updateField = (field: keyof SEOData, value: string) => {
    setData({ ...data, [activePage]: { ...current, [field]: value } });
  };

  const handleSave = async () => {
    setSaving(true);
    const payload = {
      page_path: activePage,
      ...current,
      updated_at: new Date().toISOString(),
    };

    const { error } = await dataClient
      .from("seo_settings")
      .upsert(payload, { onConflict: "page_path" });

    if (error) {
      toast.error("Failed to save SEO settings");
    } else {
      toast.success("SEO settings saved!");
    }
    setSaving(false);
  };

  if (loading) {
    return <div className="flex items-center justify-center py-20"><div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" /></div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl sm:text-3xl font-heading font-bold flex items-center gap-2">
          <Search className="w-6 h-6 text-primary" /> SEO Settings
        </h1>
        <Button onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
          Save
        </Button>
      </div>

      {/* Page tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {pages.map((p) => (
          <button
            key={p.path}
            onClick={() => setActivePage(p.path)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activePage === p.path
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="max-w-2xl space-y-6">
        <div className="bg-card rounded-xl border border-border p-6 space-y-4">
          <h3 className="font-semibold text-lg border-b border-border pb-2 flex items-center gap-2">
            <Globe className="w-4 h-4 text-primary" /> Meta Tags
          </h3>
          <div>
            <Label>Meta Title <span className="text-xs text-muted-foreground">(max 60 chars)</span></Label>
            <Input value={current.meta_title} onChange={(e) => updateField("meta_title", e.target.value)} maxLength={60} placeholder="Page title for search engines" />
            <p className="text-xs text-muted-foreground mt-1">{current.meta_title.length}/60</p>
          </div>
          <div>
            <Label>Meta Description <span className="text-xs text-muted-foreground">(max 160 chars)</span></Label>
            <Textarea value={current.meta_description} onChange={(e) => updateField("meta_description", e.target.value)} maxLength={160} rows={3} placeholder="Page description for search engines" />
            <p className="text-xs text-muted-foreground mt-1">{current.meta_description.length}/160</p>
          </div>
        </div>

        {/* Focus Keywords */}
        <div className="bg-card rounded-xl border border-border p-6 space-y-4">
          <h3 className="font-semibold text-lg border-b border-border pb-2 flex items-center gap-2">
            <Tag className="w-4 h-4 text-primary" /> Focus Keywords
          </h3>
          <div>
            <Label>Keywords <span className="text-xs text-muted-foreground">(comma separated)</span></Label>
            <Textarea value={current.focus_keywords} onChange={(e) => updateField("focus_keywords", e.target.value)} rows={3} placeholder="Best Neurologist in Agra, Neuro Specialist Near Me, Top Neurologist" />
            <p className="text-xs text-muted-foreground mt-1">Add target keywords for this page, separated by commas.</p>
          </div>
        </div>

        {/* Canonical URL */}
        <div className="bg-card rounded-xl border border-border p-6 space-y-4">
          <h3 className="font-semibold text-lg border-b border-border pb-2 flex items-center gap-2">
            <Link2 className="w-4 h-4 text-primary" /> Canonical URL
          </h3>
          <div>
            <Label>Canonical URL <span className="text-xs text-muted-foreground">(optional)</span></Label>
            <Input value={current.canonical_url} onChange={(e) => updateField("canonical_url", e.target.value)} placeholder="https://drbhartibansal1.lovable.app/about" />
            <p className="text-xs text-muted-foreground mt-1">Set the preferred URL for this page to avoid duplicate content issues.</p>
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border p-6 space-y-4">
          <h3 className="font-semibold text-lg border-b border-border pb-2">Open Graph (Social Sharing)</h3>
          <div>
            <Label>OG Title</Label>
            <Input value={current.og_title} onChange={(e) => updateField("og_title", e.target.value)} placeholder="Title shown when shared on social media" />
          </div>
          <div>
            <Label>OG Description</Label>
            <Textarea value={current.og_description} onChange={(e) => updateField("og_description", e.target.value)} rows={3} placeholder="Description shown when shared on social media" />
          </div>
          <div>
            <Label>OG Image URL</Label>
            <Input value={current.og_image} onChange={(e) => updateField("og_image", e.target.value)} placeholder="https://example.com/image.jpg" />
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border p-6 space-y-4">
          <h3 className="font-semibold text-lg border-b border-border pb-2">🤖 Robots & Indexing</h3>
          <div>
            <Label>Robots Meta <span className="text-xs text-muted-foreground">(e.g. index, follow)</span></Label>
            <Input value={current.robots_meta} onChange={(e) => updateField("robots_meta", e.target.value)} placeholder="index, follow" />
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border p-6 space-y-4">
          <h3 className="font-semibold text-lg border-b border-border pb-2">📋 Structured Data (JSON-LD)</h3>
          <div>
            <Label>Custom JSON-LD Schema <span className="text-xs text-muted-foreground">(optional)</span></Label>
            <Textarea value={current.jsonld_schema} onChange={(e) => updateField("jsonld_schema", e.target.value)} rows={8} placeholder='{"@context":"https://schema.org","@type":"WebPage",...}' className="font-mono text-xs" />
            <p className="text-xs text-muted-foreground mt-1">Paste valid JSON-LD schema. Leave empty to use default.</p>
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border p-6 space-y-4">
          <h3 className="font-semibold text-lg border-b border-border pb-2">Links</h3>
          <div>
            <Label>Internal Links <span className="text-xs text-muted-foreground">(one per line)</span></Label>
            <Textarea value={current.internal_links} onChange={(e) => updateField("internal_links", e.target.value)} rows={3} placeholder="/treatments&#10;/about&#10;/contact" />
          </div>
          <div>
            <Label>External Links <span className="text-xs text-muted-foreground">(one per line)</span></Label>
            <Textarea value={current.external_links} onChange={(e) => updateField("external_links", e.target.value)} rows={3} placeholder="https://example.com" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSEO;

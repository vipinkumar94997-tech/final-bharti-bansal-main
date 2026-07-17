"use client";

import { useEffect, useState } from "react";
import { dataClient } from "@/lib/browser-data";
import { logAudit } from "@/lib/audit-log";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  detectVideoType,
  getCanonicalVideoKey,
  normalizeFacebookVideoUrl,
  normalizeVideoKind,
  type SupportedVideoType,
} from "@/lib/video-utils";

interface VideoItem {
  id: string;
  video_url: string;
  video_type: string;
  label: string;
  display_order: number;
  is_active: boolean;
  kind: "before" | "after";
  media_has_label: boolean;
}

const empty = { video_url: "", video_type: "youtube", label: "", display_order: 0, is_active: true, kind: "before" as "before" | "after", media_has_label: false };

const AdminVideos = () => {
  const [items, setItems] = useState<VideoItem[]>([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  const fetchAll = async () => {
    const { data } = await dataClient.from("before_after_videos").select("*").order("display_order");
    if (data) setItems(data as VideoItem[]);
  };

  useEffect(() => { fetchAll(); }, []);

  const resolveVideoUrl = async (rawUrl: string): Promise<{ url: string; type: SupportedVideoType }> => {
    const detected = detectVideoType(rawUrl);
    if (detected !== "facebook") return { url: rawUrl.trim(), type: detected };

    const fallbackUrl = normalizeFacebookVideoUrl(rawUrl);
    try {
      const { data, error } = await dataClient.functions.invoke("resolve-video-url", {
        body: { url: rawUrl.trim() },
      });

      if (!error && data?.normalizedUrl) {
        return { url: data.normalizedUrl, type: "facebook" };
      }
    } catch (error) {
      console.warn("Facebook URL resolver unavailable, using local normalization", error);
    }

    return { url: fallbackUrl, type: "facebook" };
  };

  const handleSave = async () => {
    if (!form.video_url.trim()) { toast.error("Video URL is required"); return; }
    setSaving(true);
    try {
      const { url, type: detected } = await resolveVideoUrl(form.video_url);
      if (detected === "invalid") {
        toast.error("Invalid Video URL. Use a YouTube, Facebook, or direct .mp4 link.");
        return;
      }
      const order = Math.max(0, Number(form.display_order) || 0);
      const clash = items.find(i => i.display_order === order && i.id !== editId);
      if (clash) {
        toast.error(`Order ${order} is already used. Pick a different number.`);
        return;
      }
      const duplicateVideo = items.find(i => i.id !== editId && getCanonicalVideoKey(i) === getCanonicalVideoKey({ video_url: url, video_type: detected }));
      if (duplicateVideo) {
        toast.error("This video URL is already added.");
        return;
      }
      const normalizedKind = normalizeVideoKind(form.kind);
      const payload = {
        ...form,
        video_url: url,
        video_type: detected,
        kind: normalizedKind,
        label: normalizedKind === "before" ? "Before" : "After",
        display_order: order,
      };

      if (editId) {
        const { error } = await dataClient.from("before_after_videos").update(payload).eq("id", editId);
        if (error) throw error;
        toast.success("Updated!");
        logAudit({ action: "update", entity_type: "video", entity_id: editId, details: { label: payload.label, kind: payload.kind } });
      } else {
        const { data: created, error } = await dataClient.from("before_after_videos").insert(payload).select("id").single();
        if (error) throw error;
        toast.success("Added!");
        logAudit({ action: "create", entity_type: "video", entity_id: created?.id, details: { label: payload.label, kind: payload.kind } });
      }
      setOpen(false); setEditId(null); setForm(empty); fetchAll();
    } catch (e: any) {
      console.error("Save video failed:", e);
      if (e?.code === "23505" && String(e?.message || "").includes("display_order")) {
        toast.error("This order is already used. Pick a different number.");
      } else if (e?.code === "23505" && String(e?.message || "").includes("video_url")) {
        toast.error("This video URL is already added.");
      } else {
        toast.error(e?.message || "Failed to save video");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item: VideoItem) => {
    setEditId(item.id);
    setForm({
      video_url: item.video_url,
      video_type: item.video_type,
      label: item.label,
      display_order: item.display_order,
      is_active: item.is_active,
      kind: item.kind || "before",
      media_has_label: !!item.media_has_label,
    });
    setOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this video?")) return;
    const target = items.find(i => i.id === id);
    const { error } = await dataClient.from("before_after_videos").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Deleted!"); fetchAll();
    logAudit({ action: "delete", entity_type: "video", entity_id: id, details: { label: target?.label, kind: target?.kind } });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-heading font-bold">Before & After Videos</h1>
        <Button onClick={() => {
          setEditId(null);
          const nextOrder = items.length ? Math.max(...items.map(i => i.display_order)) + 1 : 0;
          setForm({ ...empty, display_order: nextOrder });
          setOpen(true);
        }}>
          <Plus className="w-4 h-4 mr-2" /> Add Video
        </Button>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Kind</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>URL</TableHead>
              <TableHead>Order</TableHead>
              <TableHead>Active</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <span className={`text-xs font-bold uppercase px-2 py-1 rounded ${normalizeVideoKind(item.kind) === "before" ? "bg-foreground/80 text-background" : "bg-primary text-primary-foreground"}`}>
                    {normalizeVideoKind(item.kind)}
                  </span>
                </TableCell>
                <TableCell className="capitalize">{item.video_type}</TableCell>
                <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">{item.video_url}</TableCell>
                <TableCell>{item.display_order}</TableCell>
                <TableCell>{item.is_active ? "✅" : "❌"}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(item)}><Pencil className="w-3 h-3" /></Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(item.id)}><Trash2 className="w-3 h-3" /></Button>
                </TableCell>
              </TableRow>
            ))}
            {items.length === 0 && (
              <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground py-8">No videos yet</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>{editId ? "Edit" : "Add"} Video</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Kind</Label>
              <Select value={form.kind} onValueChange={(v: "before" | "after") => setForm(f => ({
                ...f,
                kind: v,
                // Always sync the label to the selected kind so the on-video badge matches.
                label: v === "before" ? "Before" : "After",
              }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="before">Before</SelectItem>
                  <SelectItem value="after">After</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-[11px] text-muted-foreground mt-1">Mark whether this video shows the patient BEFORE or AFTER treatment. The label auto-fills to match.</p>

            </div>
            <div>
              <Label>Video URL</Label>
              <Input value={form.video_url} onChange={e => {
                const url = e.target.value;
                // Auto-detect video_type from the pasted URL so admins don't have to switch it manually.
                const detected = detectVideoType(url);
                setForm({ ...form, video_url: url, video_type: detected });
              }} placeholder="YouTube, Facebook, or direct MP4 URL" />
            </div>
            {/* Type is auto-detected from the URL — no manual selection needed. */}
            <div>
              <Label>Order</Label>
              <Input
                type="number"
                min={0}
                value={form.display_order}
                onChange={e => setForm({ ...form, display_order: Math.max(0, parseInt(e.target.value) || 0) })}
                placeholder="0, 1, 2..."
              />
              <p className="text-[11px] text-muted-foreground mt-1">Lower numbers appear first. Must be unique.</p>
            </div>
            <label className="flex items-start gap-2 cursor-pointer p-3 rounded-md border border-border bg-muted/30">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 accent-primary"
                checked={form.media_has_label}
                onChange={e => setForm({ ...form, media_has_label: e.target.checked })}
              />
              <span className="text-sm">
                <span className="font-medium">Media already contains Before/After label</span>
                <span className="block text-[11px] text-muted-foreground mt-0.5">
                  Enable this if your uploaded video/image already has "BEFORE" or "AFTER" text baked in. The card's header will be hidden to prevent duplicate labels.
                </span>
              </span>
            </label>
            <Button type="button" onClick={handleSave} disabled={saving} className="w-full">
              {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              {saving ? "Saving..." : `${editId ? "Update" : "Add"} Video`}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminVideos;

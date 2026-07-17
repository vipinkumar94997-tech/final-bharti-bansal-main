"use client";

import OptimizedImage from "@/components/OptimizedImage";

import { useEffect, useState } from "react";
import { dataClient } from "@/lib/browser-data";
import { logAudit } from "@/lib/audit-log";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import ImageUpload from "@/components/admin/ImageUpload";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface GalleryItem {
  id: string;
  image_url: string;
  caption: string;
  display_order: number;
  is_active: boolean;
}

const AdminGallery = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ image_url: "", caption: "", display_order: 0, is_active: true });

  const fetchAll = async () => {
    const { data } = await dataClient.from("gallery").select("*").order("display_order");
    if (data) setItems(data as GalleryItem[]);
  };

  useEffect(() => { fetchAll(); }, []);

  const handleSave = async () => {
    if (!form.image_url) { toast.error("Please upload an image first"); return; }
    const { data: created, error } = await dataClient.from("gallery").insert(form).select("id").single();
    if (error) { toast.error(error.message); return; }
    toast.success("Image added!");
    logAudit({ action: "create", entity_type: "gallery", entity_id: created?.id, details: { caption: form.caption } });
    setOpen(false);
    setForm({ image_url: "", caption: "", display_order: 0, is_active: true });
    fetchAll();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this image?")) return;
    const { error } = await dataClient.from("gallery").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Deleted!");
    logAudit({ action: "delete", entity_type: "gallery", entity_id: id });
    fetchAll();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-heading font-bold">Gallery</h1>
        <Button onClick={() => setOpen(true)}><Plus className="w-4 h-4 mr-2" /> Add Image</Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <div key={item.id} className="relative group bg-card rounded-xl border border-border overflow-hidden">
            <OptimizedImage src={item.image_url} alt={item.caption ?? ""} className="w-full aspect-square object-cover" />
            {item.caption && <p className="p-2 text-xs text-muted-foreground truncate">{item.caption}</p>}
            <Button size="icon" variant="destructive" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity w-7 h-7" onClick={() => handleDelete(item.id)}>
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
        ))}
        {items.length === 0 && <p className="text-muted-foreground col-span-full text-center py-8">No gallery images yet</p>}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>Add Gallery Image</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <ImageUpload value={form.image_url} onChange={url => setForm({ ...form, image_url: url })} folder="gallery" />
            <div>
              <Label>Caption</Label>
              <Input value={form.caption} onChange={e => setForm({ ...form, caption: e.target.value })} />
            </div>
            <div>
              <Label>Display Order</Label>
              <Input type="number" min={0} value={form.display_order} onChange={e => setForm({ ...form, display_order: Math.max(0, parseInt(e.target.value) || 0) })} />
            </div>
            <Button onClick={handleSave} className="w-full">Add Image</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminGallery;

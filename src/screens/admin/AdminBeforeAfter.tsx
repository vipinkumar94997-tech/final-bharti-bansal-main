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
import { Plus, Trash2, Pencil } from "lucide-react";
import { toast } from "sonner";

interface BeforeAfterItem {
  id: string;
  before_image_url: string;
  after_image_url: string;
  caption: string;
  display_order: number;
  is_active: boolean;
}

const empty = { before_image_url: "", after_image_url: "", caption: "", display_order: 0, is_active: true };

const AdminBeforeAfter = () => {
  const [items, setItems] = useState<BeforeAfterItem[]>([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(empty);

  const fetchAll = async () => {
    const { data } = await dataClient.from("before_after").select("*").order("display_order");
    if (data) setItems(data as BeforeAfterItem[]);
  };

  useEffect(() => { fetchAll(); }, []);

  const handleSave = async () => {
    if (!form.before_image_url || !form.after_image_url) {
      toast.error("Both before & after images are required");
      return;
    }
    if (editId) {
      const { error } = await dataClient.from("before_after").update(form).eq("id", editId);
      if (error) { toast.error(error.message); return; }
      toast.success("Updated!");
      logAudit({ action: "update", entity_type: "before_after", entity_id: editId, details: { caption: form.caption } });
    } else {
      const { data: created, error } = await dataClient.from("before_after").insert(form).select("id").single();
      if (error) { toast.error(error.message); return; }
      toast.success("Added!");
      logAudit({ action: "create", entity_type: "before_after", entity_id: created?.id, details: { caption: form.caption } });
    }
    setOpen(false);
    setEditId(null);
    setForm(empty);
    fetchAll();
  };

  const handleEdit = (item: BeforeAfterItem) => {
    setEditId(item.id);
    setForm({ before_image_url: item.before_image_url, after_image_url: item.after_image_url, caption: item.caption, display_order: item.display_order, is_active: item.is_active });
    setOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this item?")) return;
    const target = items.find(i => i.id === id);
    const { error } = await dataClient.from("before_after").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Deleted!");
    logAudit({ action: "delete", entity_type: "before_after", entity_id: id, details: { caption: target?.caption } });
    fetchAll();
  };

  const handleToggle = async (id: string, current: boolean) => {
    const { error } = await dataClient.from("before_after").update({ is_active: !current }).eq("id", id);
    if (error) { toast.error(error.message); return; }
    logAudit({ action: "update", entity_type: "before_after", entity_id: id, details: { is_active: !current } });
    fetchAll();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-heading font-bold">Before & After</h1>
        <Button onClick={() => { setEditId(null); setForm(empty); setOpen(true); }}>
          <Plus className="w-4 h-4 mr-2" /> Add Entry
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item.id} className={`bg-card rounded-xl border border-border overflow-hidden ${!item.is_active ? "opacity-50" : ""}`}>
            <div className="grid grid-cols-2 gap-1 p-2">
              <div className="relative">
                <OptimizedImage src={item.before_image_url} alt="Before" className="w-full aspect-[3/4] object-cover rounded-lg" />
                <span className="absolute top-2 left-2 bg-foreground/80 text-background text-xs font-bold px-2 py-0.5 rounded">BEFORE</span>
              </div>
              <div className="relative">
                <OptimizedImage src={item.after_image_url} alt="After" className="w-full aspect-[3/4] object-cover rounded-lg" />
                <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded">AFTER</span>
              </div>
            </div>
            {item.caption && <p className="px-3 pb-1 text-sm text-muted-foreground">{item.caption}</p>}
            <div className="flex items-center justify-between p-3 border-t border-border">
              <button onClick={() => handleToggle(item.id, item.is_active)} className={`text-xs font-medium px-2 py-1 rounded ${item.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                {item.is_active ? "Active" : "Inactive"}
              </button>
              <div className="flex gap-2">
                <Button size="icon" variant="outline" className="w-7 h-7" onClick={() => handleEdit(item)}>
                  <Pencil className="w-3 h-3" />
                </Button>
                <Button size="icon" variant="destructive" className="w-7 h-7" onClick={() => handleDelete(item.id)}>
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-muted-foreground col-span-full text-center py-8">No before/after entries yet</p>}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{editId ? "Edit" : "Add"} Before & After</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="mb-2 block font-semibold">Before Image</Label>
              <ImageUpload value={form.before_image_url} onChange={url => setForm({ ...form, before_image_url: url })} folder="before-after" />
            </div>
            <div>
              <Label className="mb-2 block font-semibold">After Image</Label>
              <ImageUpload value={form.after_image_url} onChange={url => setForm({ ...form, after_image_url: url })} folder="before-after" />
            </div>
            <div>
              <Label>Caption (optional)</Label>
              <Input value={form.caption} onChange={e => setForm({ ...form, caption: e.target.value })} />
            </div>
            <div>
              <Label>Display Order</Label>
              <Input type="number" min={0} value={form.display_order} onChange={e => setForm({ ...form, display_order: Math.max(0, parseInt(e.target.value) || 0) })} />
            </div>
            <Button onClick={handleSave} className="w-full">{editId ? "Update" : "Add"} Entry</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminBeforeAfter;

"use client";

import { useEffect, useState } from "react";
import { dataClient } from "@/lib/browser-data";
import { logAudit } from "@/lib/audit-log";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import ImageUpload from "@/components/admin/ImageUpload";
import { Plus, Pencil, Trash2, Star } from "lucide-react";
import { toast } from "sonner";

interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  is_active: boolean;
  display_order: number;
  image_url: string | null;
}

const AdminTestimonials = () => {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [form, setForm] = useState({ name: "", text: "", rating: 5, is_active: true, display_order: 0, image_url: "" });

  const fetchAll = async () => {
    const { data } = await dataClient.from("testimonials").select("*").order("display_order");
    if (data) setItems(data as Testimonial[]);
  };

  useEffect(() => { fetchAll(); }, []);

  const openNew = () => { setEditing(null); setForm({ name: "", text: "", rating: 5, is_active: true, display_order: 0, image_url: "" }); setOpen(true); };
  const openEdit = (item: Testimonial) => { setEditing(item); setForm({ name: item.name, text: item.text, rating: item.rating, is_active: item.is_active, display_order: item.display_order, image_url: item.image_url || "" }); setOpen(true); };

  const handleSave = async () => {
    if (!form.name.trim() || !form.text.trim()) { toast.error("Name and text are required"); return; }
    if (form.rating < 1 || form.rating > 5) { toast.error("Rating must be between 1 and 5"); return; }
    if (form.display_order < 0) { toast.error("Order cannot be negative"); return; }
    if (editing) {
      const { error } = await dataClient.from("testimonials").update(form).eq("id", editing.id);
      if (error) { toast.error(error.message); return; }
      toast.success("Updated!");
      logAudit({ action: "update", entity_type: "testimonial", entity_id: editing.id, details: { name: form.name } });
    } else {
      const { data: created, error } = await dataClient.from("testimonials").insert(form).select("id").single();
      if (error) { toast.error(error.message); return; }
      toast.success("Added!");
      logAudit({ action: "create", entity_type: "testimonial", entity_id: created?.id, details: { name: form.name } });
    }
    setOpen(false);
    fetchAll();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete?")) return;
    const target = items.find((i: any) => i.id === id);
    await dataClient.from("testimonials").delete().eq("id", id);
    toast.success("Deleted!");
    logAudit({ action: "delete", entity_type: "testimonial", entity_id: id, details: { name: target?.name } });
    fetchAll();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-heading font-bold">Testimonials</h1>
        <Button onClick={openNew}><Plus className="w-4 h-4 mr-2" /> Add Testimonial</Button>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Text</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Active</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell className="max-w-xs truncate">{item.text}</TableCell>
                <TableCell><div className="flex">{[...Array(item.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}</div></TableCell>
                <TableCell>{item.is_active ? "✅" : "❌"}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button size="sm" variant="outline" onClick={() => openEdit(item)}><Pencil className="w-3 h-3" /></Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(item.id)}><Trash2 className="w-3 h-3" /></Button>
                </TableCell>
              </TableRow>
            ))}
            {items.length === 0 && <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No testimonials yet</TableCell></TableRow>}
          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editing ? "Edit" : "Add"} Testimonial</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="mb-2 block font-semibold">Patient Photo (optional)</Label>
              <ImageUpload value={form.image_url} onChange={(url) => setForm({ ...form, image_url: url })} folder="testimonials" />
            </div>
            <div><Label>Name</Label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
            <div><Label>Text</Label><Textarea value={form.text} onChange={e => setForm({ ...form, text: e.target.value })} rows={4} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><Label>Rating (1-5)</Label><Input type="number" min={1} max={5} value={form.rating} onChange={e => setForm({ ...form, rating: parseInt(e.target.value) || 5 })} /></div>
              <div><Label>Order</Label><Input type="number" min={0} value={form.display_order} onChange={e => setForm({ ...form, display_order: Math.max(0, parseInt(e.target.value) || 0) })} /></div>
            </div>
            <div className="flex items-center gap-2"><Switch checked={form.is_active} onCheckedChange={v => setForm({ ...form, is_active: v })} /><Label>Active</Label></div>
            <Button onClick={handleSave} className="w-full">{editing ? "Update" : "Add"}</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminTestimonials;

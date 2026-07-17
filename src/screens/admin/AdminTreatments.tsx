"use client";

import OptimizedImage from "@/components/OptimizedImage";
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
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface Treatment {
  id: string;
  slug: string;
  title: string;
  hindi: string;
  short_desc: string;
  full_desc: string;
  symptoms: string[];
  when_to_see: string;
  image_url: string;
  display_order: number;
  is_active: boolean;
}

const emptyTreatment: Omit<Treatment, "id"> = {
  slug: "", title: "", hindi: "", short_desc: "", full_desc: "",
  symptoms: [], when_to_see: "", image_url: "", display_order: 0, is_active: true,
};

const AdminTreatments = () => {
  const [items, setItems] = useState<Treatment[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Treatment | null>(null);
  const [form, setForm] = useState(emptyTreatment);
  const [symptomsText, setSymptomsText] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchAll = async () => {
    const { data } = await dataClient.from("treatments").select("*").order("display_order");
    if (data) setItems(data as Treatment[]);
  };

  useEffect(() => { fetchAll(); }, []);

  const openNew = () => {
    setEditing(null);
    setForm(emptyTreatment);
    setSymptomsText("");
    setOpen(true);
  };

  const openEdit = (item: Treatment) => {
    setEditing(item);
    setForm({ slug: item.slug, title: item.title, hindi: item.hindi, short_desc: item.short_desc, full_desc: item.full_desc, symptoms: item.symptoms, when_to_see: item.when_to_see ?? "", image_url: item.image_url ?? "", display_order: item.display_order, is_active: item.is_active });
    setSymptomsText((item.symptoms || []).join("\n"));
    setOpen(true);
  };

  const generateSlug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const handleSave = async () => {
    if (!form.title.trim()) {
      toast.error("Title is required");
      return;
    }
    setSaving(true);
    const symptoms = symptomsText.split("\n").map(s => s.trim()).filter(Boolean);
    const slug = form.slug || generateSlug(form.title);
    const payload = { ...form, symptoms, slug };

    if (editing) {
      const { error } = await dataClient.from("treatments").update(payload).eq("id", editing.id);
      setSaving(false);
      if (error) { toast.error(error.message); return; }
      toast.success("Treatment updated!");
      logAudit({ action: "update", entity_type: "treatment", entity_id: editing.id, details: { title: payload.title, slug: payload.slug } });
    } else {
      const { data: created, error } = await dataClient.from("treatments").insert(payload).select("id").single();
      setSaving(false);
      if (error) { toast.error(error.message); return; }
      toast.success("Treatment added!");
      logAudit({ action: "create", entity_type: "treatment", entity_id: created?.id, details: { title: payload.title, slug: payload.slug } });
    }
    setOpen(false);
    fetchAll();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    const target = items.find(t => t.id === id);
    await dataClient.from("treatments").delete().eq("id", id);
    toast.success("Deleted!");
    logAudit({ action: "delete", entity_type: "treatment", entity_id: id, details: { title: target?.title } });
    fetchAll();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-heading font-bold">Treatments</h1>
        <Button onClick={openNew}><Plus className="w-4 h-4 mr-2" /> Add Treatment</Button>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Hindi</TableHead>
              <TableHead>Active</TableHead>
              <TableHead>Order</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  {item.image_url && <OptimizedImage src={item.image_url} alt="" className="w-16 h-12 object-cover rounded" />}
                </TableCell>
                <TableCell className="font-medium">{item.title}</TableCell>
                <TableCell>{item.hindi}</TableCell>
                <TableCell>{item.is_active ? "✅" : "❌"}</TableCell>
                <TableCell>{item.display_order}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button size="sm" variant="outline" onClick={() => openEdit(item)}><Pencil className="w-3 h-3" /></Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(item.id)}><Trash2 className="w-3 h-3" /></Button>
                </TableCell>
              </TableRow>
            ))}
            {items.length === 0 && (
              <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground py-8">No treatments yet</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Treatment" : "Add Treatment"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Title</Label>
                <Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              </div>
              <div>
                <Label>Hindi Title</Label>
                <Input value={form.hindi} onChange={e => setForm({ ...form, hindi: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Slug</Label>
                <Input value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} placeholder="auto-generated" />
              </div>
              <div>
                <Label>Display Order</Label>
                <Input type="number" min={0} value={form.display_order} onChange={e => setForm({ ...form, display_order: Math.max(0, parseInt(e.target.value) || 0) })} />
              </div>
            </div>
            <div>
              <Label>Short Description</Label>
              <Textarea value={form.short_desc} onChange={e => setForm({ ...form, short_desc: e.target.value })} rows={2} />
            </div>
            <div>
              <Label>Full Description</Label>
              <Textarea value={form.full_desc} onChange={e => setForm({ ...form, full_desc: e.target.value })} rows={4} />
            </div>
            <div>
              <Label>Symptoms (one per line)</Label>
              <Textarea value={symptomsText} onChange={e => setSymptomsText(e.target.value)} rows={4} placeholder="Symptom 1&#10;Symptom 2" />
            </div>
            <div>
              <Label>When to See a Doctor</Label>
              <Textarea value={form.when_to_see} onChange={e => setForm({ ...form, when_to_see: e.target.value })} rows={2} />
            </div>
            <ImageUpload value={form.image_url} onChange={url => setForm({ ...form, image_url: url })} folder="treatments" />
            <div className="flex items-center gap-2">
              <Switch checked={form.is_active} onCheckedChange={v => setForm({ ...form, is_active: v })} />
              <Label>Active</Label>
            </div>
            <Button onClick={handleSave} disabled={saving} className="w-full">
              {saving ? "Saving..." : (editing ? "Update" : "Create")} Treatment
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminTreatments;

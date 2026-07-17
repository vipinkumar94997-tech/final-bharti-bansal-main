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
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface FAQ {
  id: string;
  question: string;
  answer: string;
  display_order: number;
  is_active: boolean;
  keywords: string[];
}

const AdminFAQs = () => {
  const [items, setItems] = useState<FAQ[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<FAQ | null>(null);
  const [form, setForm] = useState({ question: "", answer: "", display_order: 0, is_active: true, keywords: "" });

  const fetchAll = async () => {
    const { data } = await dataClient.from("faqs").select("*").order("display_order");
    if (data) setItems(data as FAQ[]);
  };

  useEffect(() => { fetchAll(); }, []);

  const openNew = () => { setEditing(null); setForm({ question: "", answer: "", display_order: 0, is_active: true, keywords: "" }); setOpen(true); };
  const openEdit = (item: FAQ) => {
    setEditing(item);
    setForm({
      question: item.question,
      answer: item.answer,
      display_order: item.display_order,
      is_active: item.is_active,
      keywords: (item.keywords || []).join(", "),
    });
    setOpen(true);
  };

  const handleSave = async () => {
    const payload = {
      question: form.question,
      answer: form.answer,
      display_order: form.display_order,
      is_active: form.is_active,
      keywords: form.keywords.split(",").map((k) => k.trim()).filter(Boolean),
    };
    if (editing) {
      const { error } = await dataClient.from("faqs").update(payload).eq("id", editing.id);
      if (error) { toast.error(error.message); return; }
      toast.success("Updated!");
      logAudit({ action: "update", entity_type: "faq", entity_id: editing.id, details: { question: payload.question } });
    } else {
      const { data: created, error } = await dataClient.from("faqs").insert(payload).select("id").single();
      if (error) { toast.error(error.message); return; }
      toast.success("Added!");
      logAudit({ action: "create", entity_type: "faq", entity_id: created?.id, details: { question: payload.question } });
    }
    setOpen(false);
    fetchAll();
  };


  const handleDelete = async (id: string) => {
    if (!confirm("Delete?")) return;
    const target = items.find((f: any) => f.id === id);
    await dataClient.from("faqs").delete().eq("id", id);
    toast.success("Deleted!");
    logAudit({ action: "delete", entity_type: "faq", entity_id: id, details: { question: target?.question } });
    fetchAll();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-heading font-bold">FAQs</h1>
        <Button onClick={openNew}><Plus className="w-4 h-4 mr-2" /> Add FAQ</Button>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Question</TableHead>
              <TableHead>Answer</TableHead>
              <TableHead>Keywords</TableHead>
              <TableHead>Active</TableHead>
              <TableHead>Order</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium max-w-xs truncate">{item.question}</TableCell>
                <TableCell className="max-w-xs truncate">{item.answer}</TableCell>
                <TableCell className="max-w-xs">
                  <div className="flex flex-wrap gap-1">
                    {(item.keywords || []).slice(0, 3).map((k) => (
                      <span key={k} className="text-[10px] bg-primary/10 text-primary rounded-full px-2 py-0.5">{k}</span>
                    ))}
                    {(item.keywords || []).length > 3 && (
                      <span className="text-[10px] text-muted-foreground">+{item.keywords.length - 3}</span>
                    )}
                  </div>
                </TableCell>
                <TableCell>{item.is_active ? "✅" : "❌"}</TableCell>
                <TableCell>{item.display_order}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button size="sm" variant="outline" onClick={() => openEdit(item)}><Pencil className="w-3 h-3" /></Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(item.id)}><Trash2 className="w-3 h-3" /></Button>
                </TableCell>
              </TableRow>
            ))}
            {items.length === 0 && <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground py-8">No FAQs yet</TableCell></TableRow>}
          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editing ? "Edit" : "Add"} FAQ</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div><Label>Question</Label><Input value={form.question} onChange={e => setForm({ ...form, question: e.target.value })} /></div>
            <div><Label>Answer</Label><Textarea value={form.answer} onChange={e => setForm({ ...form, answer: e.target.value })} rows={4} /></div>
            <div>
              <Label>SEO Keywords <span className="text-xs text-muted-foreground font-normal">(comma-separated, for search visibility)</span></Label>
              <Textarea
                value={form.keywords}
                onChange={e => setForm({ ...form, keywords: e.target.value })}
                rows={2}
                placeholder="e.g. migraine treatment agra, headache doctor, migraine specialist"
              />
              <p className="text-[11px] text-muted-foreground mt-1">Group related search terms that this FAQ answers. Shown as pills on the site and included in FAQ schema.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><Label>Order</Label><Input type="number" min={0} value={form.display_order} onChange={e => setForm({ ...form, display_order: Math.max(0, parseInt(e.target.value) || 0) })} /></div>
              <div className="flex items-center gap-2 pt-6"><Switch checked={form.is_active} onCheckedChange={v => setForm({ ...form, is_active: v })} /><Label>Active</Label></div>
            </div>
            <Button onClick={handleSave} className="w-full">{editing ? "Update" : "Add"}</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminFAQs;

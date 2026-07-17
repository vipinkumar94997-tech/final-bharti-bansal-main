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
import { Plus, Pencil, Trash2, Info, X } from "lucide-react";
import { toast } from "sonner";

interface Blog {
  id: string;
  slug: string;
  title: string;
  content: string;
  excerpt: string;
  image_url: string;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
}

const emptyBlog = { slug: "", title: "", content: "", excerpt: "", image_url: "", is_published: false };

const IMAGE_MARKER_REGEX = /\[IMAGE:(.*?)\]/g;

const AdminBlogs = () => {
  const [items, setItems] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Blog | null>(null);
  const [form, setForm] = useState(emptyBlog);
  const [additionalImages, setAdditionalImages] = useState<string[]>([]);

  const fetchAll = async () => {
    setLoading(true);
    setLoadError(null);
    const { data, error } = await dataClient.from("blogs").select("*").order("created_at", { ascending: false });
    if (error) {
      setLoadError(error.message);
      toast.error(`Failed to load blogs: ${error.message}`);
    } else if (data) {
      setItems(data as Blog[]);
    }
    setLoading(false);
  };

  useEffect(() => { fetchAll(); }, []);


  // Extract image URLs from content markers
  const extractImagesFromContent = (content: string): string[] => {
    const matches = content.match(IMAGE_MARKER_REGEX);
    return matches ? matches.map(m => m.replace(/\[IMAGE:|]/g, "")) : [];
  };

  // Remove all [IMAGE:...] markers from content for clean display
  const cleanContent = (content: string): string => {
    return content.replace(IMAGE_MARKER_REGEX, "").replace(/\n{3,}/g, "\n\n").trim();
  };

  // Merge clean content with image markers for saving
  const mergeContentWithImages = (content: string, images: string[]): string => {
    let merged = content.trim();
    if (images.length > 0) {
      merged += "\n\n" + images.map(url => `[IMAGE:${url}]`).join("\n");
    }
    return merged;
  };

  const openNew = () => { setEditing(null); setForm(emptyBlog); setAdditionalImages([]); setOpen(true); };
  const openEdit = (item: Blog) => {
    setEditing(item);
    const images = extractImagesFromContent(item.content);
    const clean = cleanContent(item.content);
    setForm({ slug: item.slug, title: item.title, content: clean, excerpt: item.excerpt ?? "", image_url: item.image_url ?? "", is_published: item.is_published });
    setAdditionalImages(images);
    setOpen(true);
  };

  const generateSlug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const addAdditionalImage = (url: string) => {
    if (additionalImages.length >= 3) {
      toast.error("Maximum 3 additional images allowed");
      return;
    }
    setAdditionalImages(prev => [...prev, url]);
    toast.success("Image added!");
  };

  const removeAdditionalImage = (url: string) => {
    setAdditionalImages(prev => prev.filter(u => u !== url));
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      toast.error("Title is required");
      return;
    }
    
    // Merge content with image markers before saving
    const finalContent = mergeContentWithImages(form.content, additionalImages);
    
    const payload = {
      ...form,
      content: finalContent,
      slug: form.slug || generateSlug(form.title),
      published_at: form.is_published ? new Date().toISOString() : null,
    };
    if (editing) {
      const { error } = await dataClient.from("blogs").update(payload).eq("id", editing.id);
      if (error) { toast.error(error.message); return; }
      toast.success("Blog updated!");
      logAudit({ action: editing.is_published !== payload.is_published ? (payload.is_published ? "publish" : "unpublish") : "update", entity_type: "blog", entity_id: editing.id, details: { title: payload.title, slug: payload.slug } });
    } else {
      const { data: created, error } = await dataClient.from("blogs").insert(payload).select("id").single();
      if (error) { toast.error(error.message); return; }
      toast.success("Blog created!");
      logAudit({ action: "create", entity_type: "blog", entity_id: created?.id, details: { title: payload.title, slug: payload.slug } });
    }
    setOpen(false);
    fetchAll();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    const target = items.find(b => b.id === id);
    await dataClient.from("blogs").delete().eq("id", id);
    toast.success("Deleted!");
    logAudit({ action: "delete", entity_type: "blog", entity_id: id, details: { title: target?.title } });
    fetchAll();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-heading font-bold">Blogs</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your blog posts and articles</p>
        </div>
        <Button onClick={openNew}><Plus className="w-4 h-4 mr-2" /> Add Blog Post</Button>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4 flex items-start gap-2">
        <Info className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
        <p className="text-xs text-blue-800">
          <span className="font-semibold">Cover Image:</span> Use <span className="font-bold">1200 × 400 px</span> (3:1). You can add up to <span className="font-bold">3 additional images</span> inside the blog content. Formats: JPG, PNG, WEBP.
        </p>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Published</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading && (
              <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">Loading blogs…</TableCell></TableRow>
            )}
            {!loading && loadError && (
              <TableRow><TableCell colSpan={5} className="text-center text-destructive py-8">
                Failed to load: {loadError}
                <Button size="sm" variant="outline" className="ml-3" onClick={fetchAll}>Retry</Button>
              </TableCell></TableRow>
            )}
            {!loading && !loadError && items.map((item) => (

              <TableRow key={item.id}>
                <TableCell>{item.image_url && <OptimizedImage src={item.image_url} alt="" className="w-16 h-12 object-cover rounded" />}</TableCell>
                <TableCell className="font-medium">{item.title}</TableCell>
                <TableCell>{item.is_published ? "✅" : "Draft"}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{new Date(item.created_at).toLocaleDateString()}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button size="sm" variant="outline" onClick={() => openEdit(item)}><Pencil className="w-3 h-3" /></Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(item.id)}><Trash2 className="w-3 h-3" /></Button>
                </TableCell>
              </TableRow>
            ))}
            {!loading && !loadError && items.length === 0 && (
              <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No blog posts yet</TableCell></TableRow>
            )}

          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Blog Post" : "Add Blog Post"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Title</Label>
              <Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            </div>
            <div>
              <Label>Slug</Label>
              <Input value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} placeholder="auto-generated" />
            </div>
            <div>
              <Label>Excerpt</Label>
              <Textarea value={form.excerpt} onChange={e => setForm({ ...form, excerpt: e.target.value })} rows={2} />
            </div>
            <div>
              <Label>Content</Label>
              <Textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} rows={12} placeholder="Write your blog content here..." />
              <div className="bg-muted/50 border border-border rounded-lg p-3 mt-2 text-xs text-muted-foreground space-y-1">
                <p className="font-semibold text-foreground">Formatting Guide:</p>
                <p>• <code className="bg-muted px-1 rounded">## Heading</code> → Main heading</p>
                <p>• <code className="bg-muted px-1 rounded">### Sub-heading</code> → Sub heading</p>
                <p>• <code className="bg-muted px-1 rounded">- item</code> or <code className="bg-muted px-1 rounded">• item</code> → Bullet points</p>
                <p>• <code className="bg-muted px-1 rounded">1. item</code> → Numbered list</p>
                <p>• Normal text lines → Paragraphs</p>
              </div>
            </div>

            {/* Featured/Cover Image */}
            <div>
              <Label className="mb-2 block font-semibold">Featured Image (Cover)</Label>
              <ImageUpload value={form.image_url} onChange={url => setForm({ ...form, image_url: url })} folder="blogs" />
            </div>

            {/* Additional Blog Images (up to 3) - Completely separate from content */}
            <div>
              <Label className="mb-2 block font-semibold">Additional Blog Images ({additionalImages.length}/3)</Label>
              <p className="text-xs text-muted-foreground mb-2">These images will appear inline within the blog content automatically.</p>
              {additionalImages.length > 0 && (
                <div className="flex flex-wrap gap-3 mb-3">
                  {additionalImages.map((url, idx) => (
                    <div key={idx} className="relative group">
                      <OptimizedImage src={url} alt={`Blog image ${idx + 1}`} className="w-24 h-18 object-cover rounded-lg border border-border" />
                      <button
                        type="button"
                        onClick={() => removeAdditionalImage(url)}
                        className="absolute -top-2 -right-2 w-5 h-5 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center text-xs hover:scale-110 transition-transform"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {additionalImages.length < 3 && (
                <ImageUpload
                  value=""
                  onChange={url => addAdditionalImage(url)}
                  folder="blogs"
                />
              )}
            </div>

            <div className="flex items-center gap-2">
              <Switch checked={form.is_published} onCheckedChange={v => setForm({ ...form, is_published: v })} />
              <Label>Published</Label>
            </div>
            <Button onClick={handleSave} className="w-full">{editing ? "Update" : "Create"} Blog Post</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminBlogs;

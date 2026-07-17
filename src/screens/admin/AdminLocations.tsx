"use client";

import { useEffect, useState } from "react";
import { dataClient } from "@/lib/browser-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Pencil, Trash2, AlertCircle, CheckCircle2, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { Link } from "@/lib/router-compat";

interface City {
  id: string; name: string; slug: string; hindi: string; state: string;
  hero_intro: string; meta_title: string; meta_description: string;
  display_order: number; is_active: boolean;
}
interface AreaPage {
  id: string; city_id: string; slug: string;
  h1_main_keyword: string; h2_secondary_keyword: string;
  tertiary_keywords: string[]; area_name: string; landmark: string;
  pincode: string; distance_from_clinic: string;
  intro_content: string; body_content: string;
  meta_title: string; meta_description: string; focus_keywords: string;
  display_order: number; is_active: boolean;
}

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const emptyCity = { name: "", slug: "", hindi: "", state: "Uttar Pradesh", hero_intro: "", meta_title: "", meta_description: "", display_order: 0, is_active: true };
const emptyPage = {
  city_id: "", slug: "", h1_main_keyword: "", h2_secondary_keyword: "",
  tertiary_keywords: [] as string[], area_name: "", landmark: "", pincode: "",
  distance_from_clinic: "", intro_content: "", body_content: "",
  meta_title: "", meta_description: "", focus_keywords: "",
  display_order: 0, is_active: true,
};

const AdminLocations = () => {
  const [cities, setCities] = useState<City[]>([]);
  const [pages, setPages] = useState<AreaPage[]>([]);
  const [filterCity, setFilterCity] = useState<string>("all");

  const [cityDialog, setCityDialog] = useState(false);
  const [pageDialog, setPageDialog] = useState(false);
  const [editingCity, setEditingCity] = useState<City | null>(null);
  const [editingPage, setEditingPage] = useState<AreaPage | null>(null);
  const [cityForm, setCityForm] = useState<typeof emptyCity>(emptyCity);
  const [pageForm, setPageForm] = useState<typeof emptyPage>(emptyPage);
  const [tertiaryInput, setTertiaryInput] = useState("");

  const fetchAll = async () => {
    const { data: cs } = await dataClient.from("seo_cities").select("*").order("display_order");
    const { data: ps } = await dataClient.from("seo_area_pages").select("*").order("display_order");
    if (cs) setCities(cs as City[]);
    if (ps) setPages(ps as AreaPage[]);
  };
  useEffect(() => { fetchAll(); }, []);

  // CITY
  const openNewCity = () => { setEditingCity(null); setCityForm(emptyCity); setCityDialog(true); };
  const openEditCity = (c: City) => { setEditingCity(c); setCityForm(c); setCityDialog(true); };
  const saveCity = async () => {
    const payload = { ...cityForm, slug: cityForm.slug || slugify(cityForm.name) };
    if (!payload.name || !payload.slug) { toast.error("Name and slug required"); return; }
    const op = editingCity
      ? dataClient.from("seo_cities").update(payload).eq("id", editingCity.id)
      : dataClient.from("seo_cities").insert(payload);
    const { error } = await op;
    if (error) { toast.error(error.message); return; }
    toast.success(editingCity ? "City updated" : "City added");
    setCityDialog(false); fetchAll();
  };
  const deleteCity = async (id: string) => {
    if (!confirm("Delete this city and all its area pages?")) return;
    const { error } = await dataClient.from("seo_cities").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Deleted"); fetchAll();
  };

  // PAGE
  const openNewPage = () => {
    setEditingPage(null);
    const preferredCity = filterCity !== "all" ? filterCity : cities[0]?.id || "";
    setPageForm({ ...emptyPage, city_id: preferredCity });
    setTertiaryInput(""); setPageDialog(true);
  };
  const openEditPage = (p: AreaPage) => {
    setEditingPage(p);
    setPageForm({ ...p, tertiary_keywords: p.tertiary_keywords || [] });
    setTertiaryInput(""); setPageDialog(true);
  };
  const addTertiary = () => {
    const v = tertiaryInput.trim();
    if (v && !pageForm.tertiary_keywords.includes(v)) {
      setPageForm({ ...pageForm, tertiary_keywords: [...pageForm.tertiary_keywords, v] });
    }
    setTertiaryInput("");
  };
  const removeTertiary = (k: string) => setPageForm({ ...pageForm, tertiary_keywords: pageForm.tertiary_keywords.filter((x) => x !== k) });

  const savePage = async () => {
    const payload = { ...pageForm, slug: pageForm.slug || slugify(pageForm.h1_main_keyword) };
    if (!payload.city_id) { toast.error("Pick a city"); return; }
    if (!payload.h1_main_keyword) { toast.error("H1 main keyword is required"); return; }
    if (!payload.slug) { toast.error("Slug required"); return; }
    const op = editingPage
      ? dataClient.from("seo_area_pages").update(payload).eq("id", editingPage.id)
      : dataClient.from("seo_area_pages").insert(payload);
    const { error } = await op;
    if (error) { toast.error(error.message); return; }
    toast.success(editingPage ? "Page updated" : "Page added");
    setPageDialog(false); fetchAll();
  };
  const deletePage = async (id: string) => {
    if (!confirm("Delete this page?")) return;
    const { error } = await dataClient.from("seo_area_pages").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Deleted"); fetchAll();
  };

  // Keyword density check
  const checkKeyword = (kw: string, ...texts: string[]) => {
    if (!kw) return null;
    const lower = kw.toLowerCase();
    return texts.some((t) => t.toLowerCase().includes(lower));
  };
  const h1InIntro = checkKeyword(pageForm.h1_main_keyword, pageForm.intro_content);
  const h1InBody = checkKeyword(pageForm.h1_main_keyword, pageForm.body_content);

  const filteredPages = filterCity === "all" ? pages : pages.filter((p) => p.city_id === filterCity);
  const cityName = (id: string) => cities.find((c) => c.id === id)?.name || "—";
  const citySlug = (id: string) => cities.find((c) => c.id === id)?.slug || "";

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-heading font-bold">Locations & SEO Pages</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage city tabs and city-wise SEO landing pages. Pages auto-generate from the template.</p>
      </div>

      <Tabs defaultValue="pages">
        <TabsList>
          <TabsTrigger value="pages">SEO Pages ({pages.length})</TabsTrigger>
          <TabsTrigger value="cities">Cities ({cities.length})</TabsTrigger>
        </TabsList>

        {/* PAGES TAB */}
        <TabsContent value="pages" className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Label className="text-xs">Filter:</Label>
              <Select value={filterCity} onValueChange={setFilterCity}>
                <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All cities</SelectItem>
                  {cities.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <Button onClick={openNewPage} disabled={cities.length === 0}>
              <Plus className="w-4 h-4 mr-2" /> Add SEO Page
            </Button>
          </div>

          <div className="bg-card rounded-xl border border-border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>City</TableHead>
                  <TableHead>H1 (Main Keyword)</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Active</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPages.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="text-sm">{cityName(p.city_id)}</TableCell>
                    <TableCell className="font-medium max-w-sm truncate">{p.h1_main_keyword}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">/{p.slug}</TableCell>
                    <TableCell>{p.is_active ? "✅" : "❌"}</TableCell>
                    <TableCell className="text-right space-x-1">
                      <Link to={`/locations/${citySlug(p.city_id)}/${p.slug}`} target="_blank">
                        <Button size="sm" variant="ghost"><ExternalLink className="w-3 h-3" /></Button>
                      </Link>
                      <Button size="sm" variant="outline" onClick={() => openEditPage(p)}><Pencil className="w-3 h-3" /></Button>
                      <Button size="sm" variant="destructive" onClick={() => deletePage(p.id)}><Trash2 className="w-3 h-3" /></Button>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredPages.length === 0 && <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No pages yet</TableCell></TableRow>}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        {/* CITIES TAB */}
        <TabsContent value="cities" className="mt-4">
          <div className="flex justify-end mb-4">
            <Button onClick={openNewCity}><Plus className="w-4 h-4 mr-2" /> Add City</Button>
          </div>
          <div className="bg-card rounded-xl border border-border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Hindi</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Pages</TableHead>
                  <TableHead>Active</TableHead>
                  <TableHead>Order</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cities.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.name}</TableCell>
                    <TableCell>{c.hindi}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">/{c.slug}</TableCell>
                    <TableCell>{pages.filter((p) => p.city_id === c.id).length}</TableCell>
                    <TableCell>{c.is_active ? "✅" : "❌"}</TableCell>
                    <TableCell>{c.display_order}</TableCell>
                    <TableCell className="text-right space-x-1">
                      <Link to={`/locations/${c.slug}`} target="_blank">
                        <Button size="sm" variant="ghost"><ExternalLink className="w-3 h-3" /></Button>
                      </Link>
                      <Button size="sm" variant="outline" onClick={() => openEditCity(c)}><Pencil className="w-3 h-3" /></Button>
                      <Button size="sm" variant="destructive" onClick={() => deleteCity(c.id)}><Trash2 className="w-3 h-3" /></Button>
                    </TableCell>
                  </TableRow>
                ))}
                {cities.length === 0 && <TableRow><TableCell colSpan={7} className="text-center text-muted-foreground py-8">No cities yet</TableCell></TableRow>}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>

      {/* CITY DIALOG */}
      <Dialog open={cityDialog} onOpenChange={setCityDialog}>
        <DialogContent className="max-w-xl">
          <DialogHeader><DialogTitle>{editingCity ? "Edit" : "Add"} City</DialogTitle></DialogHeader>
          <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Name *</Label><Input value={cityForm.name} onChange={(e) => setCityForm({ ...cityForm, name: e.target.value })} placeholder="Agra" /></div>
              <div><Label>Slug *</Label><Input value={cityForm.slug} onChange={(e) => setCityForm({ ...cityForm, slug: slugify(e.target.value) })} placeholder="agra" /></div>
              <div><Label>Hindi</Label><Input value={cityForm.hindi} onChange={(e) => setCityForm({ ...cityForm, hindi: e.target.value })} placeholder="आगरा" /></div>
              <div><Label>State</Label><Input value={cityForm.state} onChange={(e) => setCityForm({ ...cityForm, state: e.target.value })} /></div>
            </div>
            <div><Label>Hero Intro</Label><Textarea value={cityForm.hero_intro} onChange={(e) => setCityForm({ ...cityForm, hero_intro: e.target.value })} rows={3} /></div>
            <div><Label>Meta Title</Label><Input value={cityForm.meta_title} onChange={(e) => setCityForm({ ...cityForm, meta_title: e.target.value })} /></div>
            <div><Label>Meta Description</Label><Textarea value={cityForm.meta_description} onChange={(e) => setCityForm({ ...cityForm, meta_description: e.target.value })} rows={2} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Display Order</Label><Input type="number" min={0} value={cityForm.display_order} onChange={(e) => setCityForm({ ...cityForm, display_order: Math.max(0, parseInt(e.target.value) || 0) })} /></div>
              <div className="flex items-center gap-2 pt-6"><Switch checked={cityForm.is_active} onCheckedChange={(v) => setCityForm({ ...cityForm, is_active: v })} /><Label>Active</Label></div>
            </div>
            <Button onClick={saveCity} className="w-full">{editingCity ? "Update" : "Add"} City</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* PAGE DIALOG */}
      <Dialog open={pageDialog} onOpenChange={setPageDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader><DialogTitle>{editingPage ? "Edit" : "Add"} SEO Page</DialogTitle></DialogHeader>
          <div className="space-y-3 max-h-[75vh] overflow-y-auto pr-2">
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <Label>City *</Label>
                <Select value={pageForm.city_id} onValueChange={(v) => setPageForm({ ...pageForm, city_id: v })}>
                  <SelectTrigger><SelectValue placeholder="Pick a city" /></SelectTrigger>
                  <SelectContent>{cities.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div><Label>URL Slug *</Label><Input value={pageForm.slug} onChange={(e) => setPageForm({ ...pageForm, slug: slugify(e.target.value) })} placeholder="auto from H1 if empty" /></div>
            </div>

            <div>
              <Label>H1 — Main Keyword *</Label>
              <Input value={pageForm.h1_main_keyword} onChange={(e) => setPageForm({ ...pageForm, h1_main_keyword: e.target.value })} placeholder="Best Neurologist in Sanjay Place, Agra" />
            </div>
            <div>
              <Label>H2 — Secondary Keyword</Label>
              <Input value={pageForm.h2_secondary_keyword} onChange={(e) => setPageForm({ ...pageForm, h2_secondary_keyword: e.target.value })} placeholder="Top Neuro Specialist Near Sanjay Place" />
            </div>

            <div>
              <Label>Tertiary Keywords (press Enter to add)</Label>
              <div className="flex gap-2">
                <Input value={tertiaryInput} onChange={(e) => setTertiaryInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTertiary(); } }} placeholder="e.g. Top 10 Neurologist in Agra" />
                <Button type="button" variant="outline" onClick={addTertiary}>Add</Button>
              </div>
              {pageForm.tertiary_keywords.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {pageForm.tertiary_keywords.map((k) => (
                    <span key={k} className="text-xs bg-accent text-primary px-2.5 py-1 rounded-full inline-flex items-center gap-1">
                      {k}
                      <button onClick={() => removeTertiary(k)} className="hover:text-destructive">×</button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div><Label>Area Name</Label><Input value={pageForm.area_name} onChange={(e) => setPageForm({ ...pageForm, area_name: e.target.value })} placeholder="Sanjay Place" /></div>
              <div><Label>Pincode</Label><Input value={pageForm.pincode} onChange={(e) => setPageForm({ ...pageForm, pincode: e.target.value })} placeholder="282002" /></div>
              <div><Label>Landmark</Label><Input value={pageForm.landmark} onChange={(e) => setPageForm({ ...pageForm, landmark: e.target.value })} /></div>
              <div><Label>Distance from Clinic</Label><Input value={pageForm.distance_from_clinic} onChange={(e) => setPageForm({ ...pageForm, distance_from_clinic: e.target.value })} placeholder="2.5 km" /></div>
            </div>

            <div>
              <Label>Intro Content (~80-120 words, shown in hero)</Label>
              <Textarea value={pageForm.intro_content} onChange={(e) => setPageForm({ ...pageForm, intro_content: e.target.value })} rows={4} />
              {pageForm.h1_main_keyword && (
                <p className={`text-xs mt-1 inline-flex items-center gap-1 ${h1InIntro ? "text-green-600" : "text-amber-600"}`}>
                  {h1InIntro ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                  Main keyword {h1InIntro ? "found" : "not found"} in intro
                </p>
              )}
            </div>
            <div>
              <Label>Body Content (~200-400 words)</Label>
              <Textarea value={pageForm.body_content} onChange={(e) => setPageForm({ ...pageForm, body_content: e.target.value })} rows={8} />
              {pageForm.h1_main_keyword && (
                <p className={`text-xs mt-1 inline-flex items-center gap-1 ${h1InBody ? "text-green-600" : "text-amber-600"}`}>
                  {h1InBody ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                  Main keyword {h1InBody ? "found" : "not found"} in body
                </p>
              )}
            </div>

            <div><Label>Meta Title</Label><Input value={pageForm.meta_title} onChange={(e) => setPageForm({ ...pageForm, meta_title: e.target.value })} /></div>
            <div><Label>Meta Description</Label><Textarea value={pageForm.meta_description} onChange={(e) => setPageForm({ ...pageForm, meta_description: e.target.value })} rows={2} /></div>
            <div><Label>Focus Keywords (comma separated, for meta)</Label><Input value={pageForm.focus_keywords} onChange={(e) => setPageForm({ ...pageForm, focus_keywords: e.target.value })} /></div>

            <div className="grid grid-cols-2 gap-3">
              <div><Label>Display Order</Label><Input type="number" min={0} value={pageForm.display_order} onChange={(e) => setPageForm({ ...pageForm, display_order: Math.max(0, parseInt(e.target.value) || 0) })} /></div>
              <div className="flex items-center gap-2 pt-6"><Switch checked={pageForm.is_active} onCheckedChange={(v) => setPageForm({ ...pageForm, is_active: v })} /><Label>Active</Label></div>
            </div>

            <Button onClick={savePage} className="w-full">{editingPage ? "Update" : "Add"} Page</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminLocations;

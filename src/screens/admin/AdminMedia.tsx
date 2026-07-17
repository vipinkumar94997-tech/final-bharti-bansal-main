"use client";

import OptimizedImage from "@/components/OptimizedImage";

import { useEffect, useMemo, useState } from "react";
import { dataClient } from "@/lib/browser-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  Image as ImageIcon,
  Search,
  RefreshCw,
  Save,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Zap,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";
import logoAsset from "@/assets/logo.png";
import doctorAsset from "@/assets/doctor.webp";
import patient1Asset from "@/assets/patients/patient1.webp";
import patient2Asset from "@/assets/patients/patient2.webp";
import patient3Asset from "@/assets/patients/patient3.webp";
import patient4Asset from "@/assets/patients/patient4.webp";
import blogAsset1 from "@/assets/blog/brain-health-blog.webp";
import blogAsset2 from "@/assets/blog/headache-blog.webp";
import blogAsset3 from "@/assets/blog/lifestyle-blog.webp";
import blogAsset4 from "@/assets/blog/nerve-disorders-blog.webp";
import blogAsset5 from "@/assets/blog/nerve-treatment-blog.webp";
import treatmentAsset1 from "@/assets/treatments/alzheimers.jpg";
import treatmentAsset2 from "@/assets/treatments/backache.jpg";
import treatmentAsset3 from "@/assets/treatments/brain-diseases.jpg";
import treatmentAsset4 from "@/assets/treatments/brain-tumor.jpg";
import treatmentAsset5 from "@/assets/treatments/cervical.jpg";
import treatmentAsset6 from "@/assets/treatments/epilepsy.jpg";
import treatmentAsset7 from "@/assets/treatments/headache.jpg";
import treatmentAsset8 from "@/assets/treatments/memory.png";
import treatmentAsset9 from "@/assets/treatments/muscle.jpg";
import treatmentAsset10 from "@/assets/treatments/muscular-dystrophy.jpg";
import treatmentAsset11 from "@/assets/treatments/myasthenia.jpg";
import treatmentAsset12 from "@/assets/treatments/nerve.jpg";
import treatmentAsset13 from "@/assets/treatments/parkinsons.jpg";
import treatmentAsset14 from "@/assets/treatments/spinal-cord.jpg";
import treatmentAsset15 from "@/assets/treatments/spinal-injury.jpg";
import treatmentAsset16 from "@/assets/treatments/stroke.jpg";
import treatmentAsset17 from "@/assets/treatments/weakness.png";

interface MediaAsset {
  id: string;
  original_path: string;
  webp_url: string | null;
  alt_text: string | null;
  source_type: string;
  category: string | null;
  file_name: string | null;
  file_size_kb: number | null;
  is_converted: boolean;
}

interface SyncCandidate {
  original_path: string;
  file_name: string;
  category: string;
  source_type: string;
}

const STATIC_ASSETS = [
  { path: "/src/assets/logo.png", category: "logo", name: "Logo" },
  { path: "/src/assets/doctor.webp", category: "hero", name: "Doctor - Hero & About" },
  { path: "/src/assets/patients/patient1.webp", category: "patient", name: "Patient 1" },
  { path: "/src/assets/patients/patient2.webp", category: "patient", name: "Patient 2" },
  { path: "/src/assets/patients/patient3.webp", category: "patient", name: "Patient 3" },
  { path: "/src/assets/patients/patient4.webp", category: "patient", name: "Patient 4" },
  { path: "/src/assets/blog/brain-health-blog.webp", category: "blog", name: "Blog - Brain Health" },
  { path: "/src/assets/blog/headache-blog.webp", category: "blog", name: "Blog - Headache" },
  { path: "/src/assets/blog/lifestyle-blog.webp", category: "blog", name: "Blog - Lifestyle" },
  { path: "/src/assets/blog/nerve-disorders-blog.webp", category: "blog", name: "Blog - Nerve Disorders" },
  { path: "/src/assets/blog/nerve-treatment-blog.webp", category: "blog", name: "Blog - Nerve Treatment" },
  { path: "/src/assets/treatments/alzheimers.jpg", category: "treatment", name: "Treatment - Alzheimers" },
  { path: "/src/assets/treatments/backache.jpg", category: "treatment", name: "Treatment - Backache" },
  { path: "/src/assets/treatments/brain-diseases.jpg", category: "treatment", name: "Treatment - Brain Diseases" },
  { path: "/src/assets/treatments/brain-tumor.jpg", category: "treatment", name: "Treatment - Brain Tumor" },
  { path: "/src/assets/treatments/cervical.jpg", category: "treatment", name: "Treatment - Cervical" },
  { path: "/src/assets/treatments/epilepsy.jpg", category: "treatment", name: "Treatment - Epilepsy" },
  { path: "/src/assets/treatments/headache.jpg", category: "treatment", name: "Treatment - Headache" },
  { path: "/src/assets/treatments/memory.png", category: "treatment", name: "Treatment - Memory" },
  { path: "/src/assets/treatments/muscle.jpg", category: "treatment", name: "Treatment - Muscle" },
  { path: "/src/assets/treatments/muscular-dystrophy.jpg", category: "treatment", name: "Treatment - Muscular Dystrophy" },
  { path: "/src/assets/treatments/myasthenia.jpg", category: "treatment", name: "Treatment - Myasthenia" },
  { path: "/src/assets/treatments/nerve.jpg", category: "treatment", name: "Treatment - Nerve" },
  { path: "/src/assets/treatments/parkinsons.jpg", category: "treatment", name: "Treatment - Parkinsons" },
  { path: "/src/assets/treatments/spinal-cord.jpg", category: "treatment", name: "Treatment - Spinal Cord" },
  { path: "/src/assets/treatments/spinal-injury.jpg", category: "treatment", name: "Treatment - Spinal Injury" },
  { path: "/src/assets/treatments/stroke.jpg", category: "treatment", name: "Treatment - Stroke" },
  { path: "/src/assets/treatments/weakness.png", category: "treatment", name: "Treatment - Weakness" },
] as const;

const STATIC_ASSET_MODULES: Record<string, string> = {
  "../../assets/logo.png": logoAsset.src,
  "../../assets/doctor.webp": doctorAsset.src,
  "../../assets/patients/patient1.webp": patient1Asset.src,
  "../../assets/patients/patient2.webp": patient2Asset.src,
  "../../assets/patients/patient3.webp": patient3Asset.src,
  "../../assets/patients/patient4.webp": patient4Asset.src,
  "../../assets/blog/brain-health-blog.webp": blogAsset1.src,
  "../../assets/blog/headache-blog.webp": blogAsset2.src,
  "../../assets/blog/lifestyle-blog.webp": blogAsset3.src,
  "../../assets/blog/nerve-disorders-blog.webp": blogAsset4.src,
  "../../assets/blog/nerve-treatment-blog.webp": blogAsset5.src,
  "../../assets/treatments/alzheimers.jpg": treatmentAsset1.src,
  "../../assets/treatments/backache.jpg": treatmentAsset2.src,
  "../../assets/treatments/brain-diseases.jpg": treatmentAsset3.src,
  "../../assets/treatments/brain-tumor.jpg": treatmentAsset4.src,
  "../../assets/treatments/cervical.jpg": treatmentAsset5.src,
  "../../assets/treatments/epilepsy.jpg": treatmentAsset6.src,
  "../../assets/treatments/headache.jpg": treatmentAsset7.src,
  "../../assets/treatments/memory.png": treatmentAsset8.src,
  "../../assets/treatments/muscle.jpg": treatmentAsset9.src,
  "../../assets/treatments/muscular-dystrophy.jpg": treatmentAsset10.src,
  "../../assets/treatments/myasthenia.jpg": treatmentAsset11.src,
  "../../assets/treatments/nerve.jpg": treatmentAsset12.src,
  "../../assets/treatments/parkinsons.jpg": treatmentAsset13.src,
  "../../assets/treatments/spinal-cord.jpg": treatmentAsset14.src,
  "../../assets/treatments/spinal-injury.jpg": treatmentAsset15.src,
  "../../assets/treatments/stroke.jpg": treatmentAsset16.src,
  "../../assets/treatments/weakness.png": treatmentAsset17.src,
};

const LEGACY_STORAGE_ASSET_MAP: Record<string, string> = {
  "/blog-headache.jpg": "/src/assets/blog/headache-blog.webp",
  "/blog-chronic.jpg": "/src/assets/blog/headache-blog.webp",
  "/blog-migraine.jpg": "/src/assets/blog/headache-blog.webp",
  "/blog-nerve.jpg": "/src/assets/blog/nerve-disorders-blog.webp",
  "/blog-treatment.jpg": "/src/assets/blog/nerve-treatment-blog.webp",
  "/blog-weakness.jpg": "/src/assets/blog/nerve-treatment-blog.webp",
  "/blog-pain.jpg": "/src/assets/blog/nerve-treatment-blog.webp",
  "/blog-neuro.jpg": "/src/assets/blog/brain-health-blog.webp",
  "/blog-brain.jpg": "/src/assets/blog/brain-health-blog.webp",
  "/blog-lifestyle.jpg": "/src/assets/blog/lifestyle-blog.webp",
};

const MEDIA_FETCH_PROXY_URL = "/api/functions/media-fetch";

const CATEGORIES = ["all", "logo", "hero", "patient", "blog", "treatment", "gallery", "before-after", "storage"];

const normalize = (value?: string | null) => value?.trim() ?? "";

const isHttpUrl = (value: string) => /^https?:\/\//i.test(value);

const getStaticAssetRuntimeUrl = (path: string) => {
  const relativePath = path.replace(/^\/src\/assets\//, "../../assets/");
  return STATIC_ASSET_MODULES[relativePath] || path.replace("/src/", "/");
};

const resolveOriginalImageSrc = (asset: MediaAsset) => {
  const originalPath = normalize(asset.original_path);

  if (!originalPath) return "";
  if (asset.source_type === "asset") return getStaticAssetRuntimeUrl(originalPath);

  const legacyAssetPath = LEGACY_STORAGE_ASSET_MAP[originalPath];
  if (legacyAssetPath) return getStaticAssetRuntimeUrl(legacyAssetPath);

  return originalPath;
};

const fetchImageViaProxy = async (imageUrl: string) => {
  const response = await fetch(`${MEDIA_FETCH_PROXY_URL}?url=${encodeURIComponent(imageUrl)}`);

  if (!response.ok) {
    let message = `Image fetch failed (${response.status})`;

    try {
      const body = await response.json();
      if (body?.error) {
        message = body.error;
      }
    } catch {
      // Ignore non-JSON proxy responses
    }

    throw new Error(message);
  }

  return response.blob();
};

const convertToWebP = async (imgSrc: string, quality = 0.8): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext("2d");

        if (!ctx) {
          reject(new Error("Canvas context failed"));
          return;
        }

        ctx.drawImage(img, 0, 0);
        canvas.toBlob(
          (blob) => {
            if (blob) resolve(blob);
            else reject(new Error("WebP conversion failed"));
          },
          "image/webp",
          quality,
        );
      } catch (err) {
        reject(new Error("Canvas draw failed - likely CORS issue"));
      }
    };

    img.onerror = () => {
      reject(new Error(`Image load failed: ${imgSrc}`));
    };

    // For relative URLs, ensure full origin
    if (imgSrc.startsWith("/")) {
      img.src = window.location.origin + imgSrc;
    } else {
      img.src = imgSrc;
    }
  });
};

const convertBlobToWebP = async (blob: Blob, quality = 0.8) => {
  const blobUrl = URL.createObjectURL(blob);

  try {
    return await convertToWebP(blobUrl, quality);
  } finally {
    URL.revokeObjectURL(blobUrl);
  }
};

const AdminMedia = () => {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [editAsset, setEditAsset] = useState<MediaAsset | null>(null);
  const [altText, setAltText] = useState("");
  const [saving, setSaving] = useState(false);
  const [converting, setConverting] = useState<string | null>(null);
  const [bulkConverting, setBulkConverting] = useState(false);
  const [bulkProgress, setBulkProgress] = useState({ done: 0, total: 0 });

  const fetchAssets = async () => {
    const { data, error } = await dataClient.from("media_assets").select("*").order("category").order("file_name");

    if (error) {
      toast.error("Failed to load media assets");
    } else {
      setAssets((data || []) as MediaAsset[]);
    }

    setLoading(false);
  };

  useEffect(() => {
    void fetchAssets();
  }, []);

  const collectSyncCandidates = async (): Promise<SyncCandidate[]> => {
    const [galleryRes, beforeAfterRes, treatmentsRes, blogsRes] = await Promise.all([
      dataClient.from("gallery").select("image_url, caption").eq("is_active", true),
      dataClient.from("before_after").select("before_image_url, after_image_url, caption").eq("is_active", true),
      dataClient.from("treatments").select("image_url, title").eq("is_active", true),
      dataClient.from("blogs").select("image_url, title"),
    ]);

    if (galleryRes.error) throw galleryRes.error;
    if (beforeAfterRes.error) throw beforeAfterRes.error;
    if (treatmentsRes.error) throw treatmentsRes.error;
    if (blogsRes.error) throw blogsRes.error;

    const unique = new Map<string, SyncCandidate>();

    const pushCandidate = (candidate: SyncCandidate) => {
      const key = normalize(candidate.original_path);
      if (!key || unique.has(key)) return;
      unique.set(key, { ...candidate, original_path: key });
    };

    STATIC_ASSETS.forEach((asset) => {
      pushCandidate({
        original_path: asset.path,
        file_name: asset.name,
        category: asset.category,
        source_type: "asset",
      });
    });

    (galleryRes.data || []).forEach((item) => {
      if (!item.image_url) return;
      pushCandidate({
        original_path: item.image_url,
        file_name: item.caption || "Gallery Image",
        category: "gallery",
        source_type: "storage",
      });
    });

    (beforeAfterRes.data || []).forEach((item) => {
      [item.before_image_url, item.after_image_url].forEach((url) => {
        if (!url) return;
        pushCandidate({
          original_path: url,
          file_name: `Before/After - ${item.caption || "Image"}`,
          category: "before-after",
          source_type: "storage",
        });
      });
    });

    (treatmentsRes.data || []).forEach((item) => {
      if (!item.image_url) return;
      pushCandidate({
        original_path: item.image_url,
        file_name: `Treatment - ${item.title}`,
        category: "treatment",
        source_type: STATIC_ASSETS.some((asset) => asset.path === item.image_url) ? "asset" : "storage",
      });
    });

    (blogsRes.data || []).forEach((item) => {
      if (!item.image_url) return;
      pushCandidate({
        original_path: item.image_url,
        file_name: `Blog - ${item.title}`,
        category: "blog",
        source_type: STATIC_ASSETS.some((asset) => asset.path === item.image_url) ? "asset" : "storage",
      });
    });

    return [...unique.values()];
  };

  const syncAllImages = async () => {
    setSyncing(true);

    try {
      const [{ data: existingAssets, error: existingError }, candidates] = await Promise.all([
        dataClient.from("media_assets").select("original_path, webp_url"),
        collectSyncCandidates(),
      ]);

      if (existingError) throw existingError;

      const knownPaths = new Set(
        (existingAssets || [])
          .flatMap((asset) => [normalize(asset.original_path), normalize(asset.webp_url)])
          .filter(Boolean),
      );

      const newAssets = candidates.filter((candidate) => {
        const key = normalize(candidate.original_path);
        if (!key || knownPaths.has(key)) return false;
        knownPaths.add(key);
        return true;
      });

      if (newAssets.length > 0) {
        const { error: insertError } = await dataClient.from("media_assets").insert(newAssets);
        if (insertError) throw insertError;
      }

      await fetchAssets();
      toast.success(newAssets.length > 0 ? `${newAssets.length} new images synced successfully!` : "All images are already synced!");
    } catch (error) {
      console.error("Error syncing images", error);
      toast.error("Error syncing images");
    } finally {
      setSyncing(false);
    }
  };

  const handleSaveAlt = async () => {
    if (!editAsset) return;

    setSaving(true);
    const { error } = await dataClient.from("media_assets").update({ alt_text: altText }).eq("id", editAsset.id);

    if (error) {
      toast.error("Failed to save alt text");
    } else {
      toast.success("Alt text saved!");
      setEditAsset(null);
      await fetchAssets();
    }

    setSaving(false);
  };

  const getImageSrc = (asset: MediaAsset) => {
    if (normalize(asset.webp_url)) return normalize(asset.webp_url);
    return resolveOriginalImageSrc(asset);
  };

  const replaceImageInSource = async (asset: MediaAsset, webpUrl: string) => {
    const originalPath = normalize(asset.original_path);
    if (!originalPath) return;

    if (asset.category === "gallery") {
      await dataClient.from("gallery").update({ image_url: webpUrl }).eq("image_url", originalPath);
    }

    if (asset.category === "before-after") {
      await dataClient.from("before_after").update({ before_image_url: webpUrl }).eq("before_image_url", originalPath);
      await dataClient.from("before_after").update({ after_image_url: webpUrl }).eq("after_image_url", originalPath);
    }

    if (asset.category === "treatment" && asset.source_type === "storage") {
      await dataClient.from("treatments").update({ image_url: webpUrl }).eq("image_url", originalPath);
    }

    if (asset.category === "blog" && asset.source_type === "storage") {
      await dataClient.from("blogs").update({ image_url: webpUrl }).eq("image_url", originalPath);
    }
  };

  const convertAsset = async (asset: MediaAsset) => {
    const imageSrc = resolveOriginalImageSrc(asset);
    if (!imageSrc) throw new Error("Image source not found");

    const needsProxy = isHttpUrl(imageSrc) && !imageSrc.startsWith(window.location.origin);
    const webpBlob = needsProxy
      ? await convertBlobToWebP(await fetchImageViaProxy(imageSrc))
      : await convertToWebP(imageSrc);

    const safeBaseName = (asset.file_name || asset.original_path.split("/").pop() || "image")
      .replace(/[^a-zA-Z0-9-_]/g, "-")
      .replace(/-+/g, "-")
      .toLowerCase();

    const fileName = `webp/${safeBaseName}-${asset.id}-${Date.now()}.webp`;

    const { error: uploadError } = await dataClient.storage
      .from("uploads")
      .upload(fileName, webpBlob, { contentType: "image/webp", upsert: true });

    if (uploadError) throw uploadError;

    const { data: urlData } = dataClient.storage.from("uploads").getPublicUrl(fileName);
    const webpUrl = urlData.publicUrl;

    const { error: updateError } = await dataClient
      .from("media_assets")
      .update({
        webp_url: webpUrl,
        is_converted: true,
        file_size_kb: Math.round(webpBlob.size / 1024),
      })
      .eq("id", asset.id);

    if (updateError) throw updateError;

    await replaceImageInSource(asset, webpUrl);
  };

  const handleConvertSingle = async (asset: MediaAsset) => {
    setConverting(asset.id);

    try {
      await convertAsset(asset);
      toast.success(`${asset.file_name || "Image"} converted to WebP!`);
      await fetchAssets();
    } catch (error: any) {
      console.error("WebP conversion error:", error);
      toast.error(`Failed to convert: ${error.message}`);
    } finally {
      setConverting(null);
    }
  };

  const handleBulkConvert = async () => {
    const unconverted = assets.filter((asset) => !asset.is_converted);

    if (unconverted.length === 0) {
      toast.info("All images are already converted!");
      return;
    }

    setBulkConverting(true);
    setBulkProgress({ done: 0, total: unconverted.length });

    let successCount = 0;

    for (let index = 0; index < unconverted.length; index += 1) {
      try {
        await convertAsset(unconverted[index]);
        successCount += 1;
      } catch (error) {
        console.error(`Failed to convert ${unconverted[index].file_name || "image"}:`, error);
      }

      setBulkProgress({ done: index + 1, total: unconverted.length });
    }

    await fetchAssets();
    setBulkConverting(false);
    toast.success(`${successCount}/${unconverted.length} images converted to WebP!`);
  };

  const filtered = useMemo(
    () => assets.filter((asset) => {
      const matchCategory = category === "all" || (asset.category || "") === category;
      const matchSearch =
        !search
        || (asset.file_name || "").toLowerCase().includes(search.toLowerCase())
        || (asset.alt_text || "").toLowerCase().includes(search.toLowerCase());

      return matchCategory && matchSearch;
    }),
    [assets, category, search],
  );

  const currentIndex = editAsset ? filtered.findIndex((asset) => asset.id === editAsset.id) : -1;

  const stats = {
    total: assets.length,
    withAlt: assets.filter((asset) => normalize(asset.alt_text) !== "").length,
    converted: assets.filter((asset) => asset.is_converted).length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Media Management</h1>
          <p className="text-sm text-muted-foreground">Manage all website images, alt text & WebP optimization</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={syncAllImages} disabled={syncing} variant="outline">
            <RefreshCw className={`w-4 h-4 mr-2 ${syncing ? "animate-spin" : ""}`} />
            {syncing ? "Syncing..." : "Sync Images"}
          </Button>
          <Button onClick={handleBulkConvert} disabled={bulkConverting || syncing}>
            <Zap className="w-4 h-4 mr-2" />
            {bulkConverting ? "Converting..." : "Convert All to WebP"}
          </Button>
        </div>
      </div>

      {bulkConverting && (
        <Card>
          <CardContent className="p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span>Converting images to WebP...</span>
              <span className="font-medium">{bulkProgress.done}/{bulkProgress.total}</span>
            </div>
            <Progress value={(bulkProgress.done / bulkProgress.total) * 100} />
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-primary">{stats.total}</p>
            <p className="text-xs text-muted-foreground">Total Images</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-primary">{stats.withAlt}</p>
            <p className="text-xs text-muted-foreground">With Alt Text</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-primary">{stats.converted}</p>
            <p className="text-xs text-muted-foreground">WebP Converted</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-destructive">{stats.total - stats.converted}</p>
            <p className="text-xs text-muted-foreground">Not Converted</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search images..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              variant={category === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setCategory(cat)}
              className="capitalize"
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filtered.map((asset) => (
          <Card
            key={asset.id}
            className="group cursor-pointer hover:shadow-md transition-shadow overflow-hidden"
            onClick={() => {
              setEditAsset(asset);
              setAltText(asset.alt_text || "");
            }}
          >
            <div className="aspect-square bg-muted/30 relative overflow-hidden">
              <OptimizedImage
                src={getImageSrc(asset)}
                alt={asset.alt_text || asset.file_name || "Media asset"}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/placeholder.svg";
                }}
              />

              <div className="absolute top-2 right-2 flex gap-1">
                {asset.alt_text ? (
                  <Badge variant="secondary" className="bg-primary/90 text-primary-foreground text-[10px] px-1.5">
                    <CheckCircle2 className="w-3 h-3" />
                  </Badge>
                ) : (
                  <Badge variant="destructive" className="text-[10px] px-1.5">
                    <AlertCircle className="w-3 h-3" />
                  </Badge>
                )}
                {asset.is_converted && (
                  <Badge variant="secondary" className="bg-primary/80 text-primary-foreground text-[10px] px-1.5">
                    WebP
                  </Badge>
                )}
              </div>

              {converting === asset.id && (
                <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
                  <Loader2 className="w-6 h-6 animate-spin text-primary" />
                </div>
              )}

              <Badge className="absolute bottom-2 left-2 text-[10px] capitalize">{asset.category || "general"}</Badge>
            </div>

            <CardContent className="p-2">
              <p className="text-xs font-medium truncate">{asset.file_name || "Untitled image"}</p>
              <p className="text-[10px] text-muted-foreground truncate">
                {asset.is_converted ? "✅ WebP" : "Not converted yet"}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <ImageIcon className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
          <p className="text-muted-foreground">
            {assets.length === 0 ? 'Click "Sync Images" to load all website images' : "No images match your filter"}
          </p>
        </div>
      )}

      <Dialog open={!!editAsset} onOpenChange={(open) => !open && setEditAsset(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-0">
          <DialogHeader className="sticky top-0 z-10 bg-background border-b px-6 py-4">
            <DialogTitle className="flex items-center justify-between pr-6">
              <span className="text-lg">Edit Image Details</span>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => {
                      if (filtered.length === 0 || currentIndex < 0) return;
                      const prev = currentIndex > 0 ? filtered[currentIndex - 1] : filtered[filtered.length - 1];
                      setEditAsset(prev);
                      setAltText(prev.alt_text || "");
                    }}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <span className="text-sm font-normal text-muted-foreground min-w-[60px] text-center">
                    {editAsset && currentIndex >= 0 ? `${currentIndex + 1} / ${filtered.length}` : ""}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => {
                      if (filtered.length === 0 || currentIndex < 0) return;
                      const next = currentIndex < filtered.length - 1 ? filtered[currentIndex + 1] : filtered[0];
                      setEditAsset(next);
                      setAltText(next.alt_text || "");
                    }}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </DialogTitle>
          </DialogHeader>

          {editAsset && (
            <div className="px-6 pb-6 pt-4 space-y-5">
              <div className="rounded-xl overflow-hidden border border-border bg-muted/20 flex items-center justify-center" style={{ minHeight: '200px' }}>
                <OptimizedImage
                  src={getImageSrc(editAsset)}
                  alt={editAsset.alt_text || editAsset.file_name || "Media asset"}
                  className="w-full max-h-64 object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/placeholder.svg";
                  }}
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm bg-muted/30 rounded-lg p-4">
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wide">Name</span>
                  <p className="font-medium mt-0.5 truncate">{editAsset.file_name || "Untitled image"}</p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wide">Category</span>
                  <p className="font-medium mt-0.5 capitalize">{editAsset.category || "general"}</p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wide">Source</span>
                  <p className="font-medium mt-0.5 capitalize">{editAsset.source_type}</p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wide">WebP Status</span>
                  <p className="font-medium mt-0.5">{editAsset.is_converted ? "✅ Converted" : "❌ Not converted"}</p>
                </div>
                {(editAsset.file_size_kb || 0) > 0 && (
                  <div>
                    <span className="text-muted-foreground text-xs uppercase tracking-wide">WebP Size</span>
                    <p className="font-medium mt-0.5">{editAsset.file_size_kb} KB</p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-semibold">Alt Text (SEO)</Label>
                <Textarea
                  value={altText}
                  onChange={(e) => setAltText(e.target.value)}
                  placeholder="Describe this image for SEO and accessibility..."
                  rows={3}
                  className="resize-none"
                />
                <p className="text-xs text-muted-foreground">Good alt text improves SEO and accessibility.</p>
              </div>

              <div className="flex gap-2 justify-between pt-2 border-t">
                <div>
                  {!editAsset.is_converted && (
                    <Button
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        void handleConvertSingle(editAsset);
                      }}
                      disabled={converting === editAsset.id}
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      {converting === editAsset.id ? "Converting..." : "Convert to WebP"}
                    </Button>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setEditAsset(null)}>Cancel</Button>
                  <Button onClick={() => void handleSaveAlt()} disabled={saving}>
                    <Save className="w-4 h-4 mr-2" />
                    {saving ? "Saving..." : "Save Alt Text"}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminMedia;

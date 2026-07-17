"use client";

import OptimizedImage from "@/components/OptimizedImage";

import { useState } from "react";
import { dataClient } from "@/lib/browser-data";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, X, ImageIcon, Crop as CropIcon } from "lucide-react";
import { toast } from "sonner";
import ImageCropDialog from "./ImageCropDialog";


interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  bucket?: string;
  folder?: string;
  multiple?: boolean;
  onMultipleUpload?: (urls: string[]) => void;
}

const CATEGORY_BY_FOLDER: Record<string, string> = {
  blogs: "blog",
  treatments: "treatment",
  gallery: "gallery",
  "before-after": "before-after",
  images: "storage",
};

const ImageUpload = ({ value, onChange, bucket = "uploads", folder = "images", multiple = false, onMultipleUpload }: ImageUploadProps) => {
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [cropFile, setCropFile] = useState<File | null>(null);


  const registerMediaAsset = async (url: string, file: File) => {
    const category = CATEGORY_BY_FOLDER[folder] || "storage";
    const { data: existing, error: lookupError } = await dataClient
      .from("media_assets")
      .select("id")
      .eq("original_path", url)
      .maybeSingle();

    if (lookupError) {
      throw lookupError;
    }

    if (existing) return;

    const { error: insertError } = await dataClient.from("media_assets").insert({
      original_path: url,
      file_name: file.name.replace(/\.[^.]+$/, ""),
      file_size_kb: Math.max(1, Math.round(file.size / 1024)),
      source_type: "storage",
      category,
      is_converted: false,
    });

    if (insertError) {
      throw insertError;
    }
  };

  const uploadFile = async (file: File): Promise<string | null> => {
    const ext = file.name.split(".").pop();
    const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`;
    const { error } = await dataClient.storage.from(bucket).upload(fileName, file);
    if (error) {
      toast.error("Upload failed: " + error.message);
      return null;
    }
    const { data } = dataClient.storage.from(bucket).getPublicUrl(fileName);

    try {
      await registerMediaAsset(data.publicUrl, file);
    } catch (error) {
      console.error("Failed to register uploaded image in media library", error);
      toast.error("Image uploaded, but media library sync failed");
    }

    return data.publicUrl;
  };

  const uploadSingleFile = async (file: File) => {
    setUploading(true);
    const url = await uploadFile(file);
    if (url) {
      onChange(url);
      toast.success("Image uploaded!");
    }
    setUploading(false);
  };

  const handleFiles = async (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    if (fileArray.length === 0) return;

    if (multiple && onMultipleUpload) {
      setUploading(true);
      const urls: string[] = [];
      for (const file of fileArray) {
        const url = await uploadFile(file);
        if (url) urls.push(url);
      }
      if (urls.length > 0) {
        onMultipleUpload(urls);
        toast.success(`${urls.length} image(s) uploaded!`);
      }
      setUploading(false);
    } else {
      // Open crop dialog before uploading
      setCropFile(fileArray[0]);
    }
  };


  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    await handleFiles(files);
    e.target.value = ""; // allow re-selecting the same file
  };


  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      await handleFiles(files);
    }
  };

  return (
    <div className="space-y-2">
      <Label>Image</Label>
      {value && (
        <div className="relative inline-block">
          <OptimizedImage src={value} alt="Preview" className="w-32 h-24 object-cover rounded-lg border border-border" />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute -top-2 -right-2 w-5 h-5 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center text-xs"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Drag & Drop Area */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer ${
          dragActive ? "border-primary bg-accent/50" : "border-border hover:border-primary/50"
        }`}
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleUpload}
          disabled={uploading}
          multiple={multiple}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div className="flex flex-col items-center gap-2">
          {uploading ? (
            <>
              <Upload className="w-8 h-8 text-primary animate-bounce" />
              <span className="text-sm text-muted-foreground">Uploading...</span>
            </>
          ) : (
            <>
              <ImageIcon className="w-8 h-8 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Drag & drop {multiple ? "images" : "an image"} here, or click to browse
              </span>
              <span className="text-xs text-muted-foreground">Supports JPG, PNG, WEBP</span>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground">Or paste URL:</span>
        <Input
          type="url"
          placeholder="https://..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 text-xs"
        />
      </div>

      <ImageCropDialog
        file={cropFile}
        open={!!cropFile}
        onCancel={() => setCropFile(null)}
        onConfirm={async (cropped) => {
          setCropFile(null);
          await uploadSingleFile(cropped);
        }}
      />
    </div>

  );
};

export default ImageUpload;

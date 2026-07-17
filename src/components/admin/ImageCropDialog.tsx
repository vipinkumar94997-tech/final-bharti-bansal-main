"use client";

import { useCallback, useState } from "react";
import Cropper, { Area } from "react-easy-crop";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Props {
  file: File | null;
  open: boolean;
  onCancel: () => void;
  onConfirm: (croppedFile: File) => void;
  defaultAspect?: number;
}

const ASPECTS: { label: string; value: number }[] = [
  { label: "Free", value: 0 },
  { label: "Square 1:1", value: 1 },
  { label: "Landscape 4:3", value: 4 / 3 },
  { label: "Wide 16:9", value: 16 / 9 },
  { label: "Portrait 3:4", value: 3 / 4 },
];

async function getCroppedBlob(imageSrc: string, area: Area, mime = "image/jpeg"): Promise<Blob> {
  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = imageSrc;
  });
  const canvas = document.createElement("canvas");
  canvas.width = area.width;
  canvas.height = area.height;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(image, area.x, area.y, area.width, area.height, 0, 0, area.width, area.height);
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Canvas empty"))), mime, 0.92);
  });
}

const ImageCropDialog = ({ file, open, onCancel, onConfirm, defaultAspect = 0 }: Props) => {
  const [imageSrc, setImageSrc] = useState<string>("");
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [aspect, setAspect] = useState<number>(defaultAspect);
  const [croppedArea, setCroppedArea] = useState<Area | null>(null);
  const [saving, setSaving] = useState(false);

  const onCropComplete = useCallback((_: Area, pixels: Area) => setCroppedArea(pixels), []);

  // Load file when opened
  if (file && open && !imageSrc) {
    const reader = new FileReader();
    reader.onload = () => setImageSrc(reader.result as string);
    reader.readAsDataURL(file);
  }

  const reset = () => {
    setImageSrc("");
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setCroppedArea(null);
    setAspect(defaultAspect);
  };

  const handleConfirm = async () => {
    if (!croppedArea || !file || !imageSrc) return;
    setSaving(true);
    try {
      const mime = file.type.startsWith("image/") ? file.type : "image/jpeg";
      const blob = await getCroppedBlob(imageSrc, croppedArea, mime);
      const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
      const cropped = new File([blob], `cropped-${Date.now()}.${ext}`, { type: mime });
      onConfirm(cropped);
      reset();
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => { reset(); onCancel(); };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleCancel()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader><DialogTitle>Crop image</DialogTitle></DialogHeader>

        <div className="relative w-full h-[400px] bg-muted rounded-lg overflow-hidden">
          {imageSrc && (
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={aspect === 0 ? undefined : aspect}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
              restrictPosition={false}
            />
          )}
        </div>

        <div className="grid sm:grid-cols-2 gap-4 pt-2">
          <div>
            <Label className="text-xs mb-1.5 block">Aspect ratio</Label>
            <Select value={String(aspect)} onValueChange={(v) => setAspect(Number(v))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {ASPECTS.map((a) => (
                  <SelectItem key={a.label} value={String(a.value)}>{a.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs mb-1.5 block">Zoom ({zoom.toFixed(1)}x)</Label>
            <Slider min={1} max={4} step={0.1} value={[zoom]} onValueChange={(v) => setZoom(v[0])} />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleCancel}>Cancel</Button>
          <Button onClick={handleConfirm} disabled={!croppedArea || saving}>
            {saving ? "Processing..." : "Crop & Upload"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ImageCropDialog;

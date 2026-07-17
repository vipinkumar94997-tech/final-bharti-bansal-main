"use client";

import { useState } from "react";
import type { ImageProps } from "next/image";
import { cn } from "@/lib/utils";
import OptimizedImage from "@/components/OptimizedImage";

interface LazyImageProps extends Omit<ImageProps, "src"> {
  src?: string | null;
  wrapperClassName?: string;
}

/**
 * Lazy-loaded image with animated blur skeleton placeholder.
 * Use for non-LCP / below-the-fold images.
 */
const LazyImage = ({ className, wrapperClassName, src, alt, onLoad, ...props }: LazyImageProps) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={cn("relative overflow-hidden bg-muted", wrapperClassName)}>
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-muted via-muted/60 to-muted animate-pulse" />
      )}
      <OptimizedImage
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={(e) => { setLoaded(true); onLoad?.(e); }}
        className={cn(
          "transition-all duration-700 ease-out",
          loaded ? "opacity-100 blur-0 scale-100" : "opacity-0 blur-md scale-105",
          className,
        )}
        {...props}
      />
    </div>
  );
};

export default LazyImage;

import Image, { type ImageProps } from "next/image";

type OptimizedImageProps = Omit<ImageProps, "src" | "width" | "height"> & {
  src?: ImageProps["src"] | null;
  width?: number | `${number}`;
  height?: number | `${number}`;
};

export default function OptimizedImage({
  src,
  alt,
  width = 1200,
  height = 800,
  sizes = "(max-width: 768px) 100vw, 50vw",
  ...props
}: OptimizedImageProps) {
  if (!src) return null;

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      {...props}
    />
  );
}

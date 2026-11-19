import Image from "next/image";
import type { ProjectImage } from "@/data/projects";

// Aspect-ratio-correct image slot: renders next/image when a src exists,
// otherwise a quiet placeholder block, so layout is identical before and
// after real screenshots drop in.
export default function ImagePlaceholder({
  image,
  alt,
  sizes,
  priority = false,
  aspectOverride,
  className = "",
}: {
  image: ProjectImage;
  alt: string;
  sizes: string;
  priority?: boolean;
  aspectOverride?: number;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-surface ${className}`}
      style={{ aspectRatio: aspectOverride ?? image.aspect }}
    >
      {image.src ? (
        <Image
          src={image.src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        // TODO: real screenshot — set src in data/projects.ts.
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-br from-surface via-border/40 to-border/70"
        />
      )}
    </div>
  );
}

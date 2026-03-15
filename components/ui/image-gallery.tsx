"use client";

import React from "react";
import Image from "next/image";
import { ExternalLink, Instagram } from "lucide-react";
import { useInView } from "framer-motion";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { cn } from "@/lib/utils";
import type { GalleryImage } from "@/lib/instagram-gallery";

interface ImageGalleryProps {
  images: GalleryImage[];
  className?: string;
  title?: string;
  subtitle?: string;
  profileUrl?: string;
}

export function ImageGallery({
  images,
  className,
  title = "Comp Khopcha",
  subtitle = "A scrapbook wall for the class page.",
  profileUrl,
}: ImageGalleryProps) {
  const columns = distributeImages(images, 3);

  return (
    <div className={cn("relative w-full px-0 py-0", className)}>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[color:var(--accent-rose)]">
            <Instagram className="h-5 w-5" strokeWidth={1.9} />
            <p className="eyebrow !tracking-[0.22em]">Class Page</p>
          </div>
          <h3 className="handwritten text-4xl leading-tight text-[color:var(--accent-clay)] md:text-5xl">
            {title}
          </h3>
          <p className="max-w-2xl text-sm leading-relaxed text-[color:var(--ink-soft)] md:text-base">
            {subtitle}
          </p>
        </div>

        {profileUrl ? (
          <a
            href={profileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[color:rgba(120,90,76,0.16)] bg-[color:rgba(255,252,247,0.92)] px-4 py-2.5 text-sm font-medium text-[color:var(--ink-dark)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_20px_rgba(113,76,61,0.08)]"
          >
            Open comp_khopcha
            <ExternalLink className="h-4 w-4" strokeWidth={1.8} />
          </a>
        ) : null}
      </div>

      <div className="mx-auto grid w-full max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {columns.map((column, col) => (
          <div key={col} className="grid gap-6">
            {column.map((image, index) => (
              <AnimatedImage
                key={`${col}-${index}-${image.src}`}
                alt={image.alt}
                src={image.src}
                ratio={image.ratio}
                caption={image.caption}
                href={image.href}
                placeholder={image.placeholder}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

interface AnimatedImageProps {
  alt: string;
  src: string;
  caption: string;
  href?: string;
  className?: string;
  placeholder?: string;
  ratio: number;
}

function AnimatedImage({
  alt,
  src,
  ratio,
  caption,
  href,
  placeholder,
}: AnimatedImageProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [isLoading, setIsLoading] = React.useState(true);
  const [imgSrc, setImgSrc] = React.useState(src);

  const handleError = () => {
    if (placeholder) {
      setImgSrc(placeholder);
    }
  };

  const frame = (
    <AspectRatio
      ref={ref}
      ratio={ratio}
      className="group/image relative size-full overflow-hidden rounded-[1.6rem] border border-[color:rgba(120,90,76,0.16)] bg-[color:rgba(255,249,242,0.92)] p-2.5 shadow-[0_18px_35px_rgba(113,76,61,0.08)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.45),transparent_35%)]" />
      <div className="absolute inset-2 overflow-hidden rounded-[0.9rem]">
        <Image
          key={imgSrc}
          alt={alt}
          src={imgSrc}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={cn(
            "object-cover opacity-0 transition-all duration-1000 ease-in-out",
            {
              "opacity-100": isInView && !isLoading,
            },
          )}
          onLoad={() => setIsLoading(false)}
          onError={handleError}
        />
      </div>
      <div className="pointer-events-none absolute inset-x-4 bottom-4 rounded-full bg-[color:rgba(63,43,34,0.6)] px-3 py-2 text-center text-xs uppercase tracking-[0.22em] text-[color:#fff9f4] backdrop-blur-[2px] font-medium">
        {caption}
      </div>
    </AspectRatio>
  );

  if (!href) {
    return frame;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="block transition duration-300 hover:-translate-y-1"
    >
      {frame}
    </a>
  );
}

function distributeImages(images: GalleryImage[], columnCount: number) {
  const columns = Array.from(
    { length: columnCount },
    () => [] as GalleryImage[],
  );

  images.forEach((image, index) => {
    columns[index % columnCount].push(image);
  });

  return columns;
}

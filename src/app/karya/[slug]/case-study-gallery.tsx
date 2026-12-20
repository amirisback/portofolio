"use client";

import { useState } from "react";
import Image from "next/image";
import type { GalleryImage } from "@/types/portfolio";
import {
  LightboxModal,
  type LightboxLabels,
} from "@/app/_components/lightbox-modal";
import { ExpandIcon } from "@/app/_components/icons";

interface CaseStudyGalleryProps {
  images: GalleryImage[];
  projectTitle: string;
  lightboxLabels: LightboxLabels;
}

export function CaseStudyGallery({
  images,
  projectTitle,
  lightboxLabels,
}: CaseStudyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [open, setOpen] = useState(false);

  const handleOpen = (index: number) => {
    setActiveIndex(index);
    setOpen(true);
  };

  return (
    <>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
        {images.map((image, index) => {
          const isWide = image.aspect !== "portrait";
          return (
            <figure
              key={image.id}
              className={`group flex flex-col ${
                isWide ? "md:col-span-7" : "md:col-span-5"
              }`}
            >
              <button
                type="button"
                onClick={() => handleOpen(index)}
                className={`relative block w-full cursor-pointer overflow-hidden border border-border bg-secondary text-left ${
                  image.aspect === "portrait"
                    ? "aspect-[4/5]"
                    : "aspect-[16/10]"
                }`}
                aria-label={`Perbesar gambar: ${image.alt}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={
                    isWide
                      ? "(max-width: 768px) 100vw, 58vw"
                      : "(max-width: 768px) 100vw, 42vw"
                  }
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute right-3 bottom-3 inline-flex h-9 items-center gap-1.5 rounded-sm border border-border bg-background/92 px-3 text-xs font-medium text-foreground backdrop-blur-sm transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <ExpandIcon width={14} height={14} />
                  <span>{image.phase ?? "Detail"}</span>
                </span>
              </button>
              <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
                <span className="mr-2 font-mono text-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {image.caption}
              </figcaption>
            </figure>
          );
        })}
      </div>

      <LightboxModal
        images={images}
        initialIndex={activeIndex}
        open={open}
        title={projectTitle}
        labels={lightboxLabels}
        onClose={() => setOpen(false)}
      />
    </>
  );
}

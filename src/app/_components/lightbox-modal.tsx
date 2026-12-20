"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { GalleryImage } from "@/types/portfolio";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "./icons";

export interface LightboxLabels {
  previous: string;
  next: string;
  close: string;
  zoomIn: string;
  zoomOut: string;
  keyboardHint: string;
}

interface LightboxModalProps {
  images: GalleryImage[];
  initialIndex: number;
  open: boolean;
  onClose: () => void;
  title?: string;
  labels?: LightboxLabels;
}

const DEFAULT_LABELS: LightboxLabels = {
  previous: "Gambar sebelumnya",
  next: "Gambar berikutnya",
  close: "Tutup lightbox",
  zoomIn: "Perbesar",
  zoomOut: "Perkecil",
  keyboardHint: "Gunakan panah kiri/kanan atau Esc untuk menutup",
};

export function LightboxModal({
  images,
  initialIndex,
  open,
  onClose,
  title,
  labels = DEFAULT_LABELS,
}: LightboxModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoomed, setZoomed] = useState(false);
  const [syncKey, setSyncKey] = useState(`${open}:${initialIndex}`);

  const nextSyncKey = `${open}:${initialIndex}`;
  if (nextSyncKey !== syncKey) {
    setSyncKey(nextSyncKey);
    setCurrentIndex(initialIndex);
    setZoomed(false);
  }

  const safeIndex =
    images.length > 0
      ? Math.min(Math.max(currentIndex, 0), images.length - 1)
      : 0;
  const activeImage = images[safeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (open && images.length > 0) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open, images.length]);

  useEffect(() => {
    if (!open || images.length <= 1) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setZoomed(false);
        setCurrentIndex((prev) => (prev + 1) % images.length);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setZoomed(false);
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, images.length]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !open) {
      return;
    }
    if ("closedBy" in HTMLDialogElement.prototype) {
      return;
    }

    const isOutside = (event: PointerEvent): boolean => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [open]);

  const handlePrevious = () => {
    setZoomed(false);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setZoomed(false);
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  if (images.length === 0) {
    return null;
  }

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-label={title ?? activeImage?.alt ?? "Lightbox galeri"}
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = "";
        }
        setZoomed(false);
        onClose();
      }}
      className="m-auto w-[min(94vw,1220px)] max-w-none bg-transparent p-0 text-[#fafaf9] open:flex open:flex-col"
    >
      {activeImage ? (
        <div className="flex flex-col border border-[#292524] bg-[#0c0a09] shadow-2xl">
          <div className="flex items-center justify-between gap-4 border-b border-[#292524] px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-[#fafaf9]">
                {title ?? activeImage.alt}
              </p>
              <p className="font-mono text-xs text-[#a8a29e]">
                {String(safeIndex + 1).padStart(2, "0")} /{" "}
                {String(images.length).padStart(2, "0")}
                {activeImage.phase ? ` — ${activeImage.phase}` : ""}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((prev) => !prev)}
                aria-label={zoomed ? labels.zoomOut : labels.zoomIn}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#38332f] text-[#fafaf9] transition-colors hover:bg-[#221e1b]"
              >
                {zoomed ? <ZoomOutIcon /> : <ZoomInIcon />}
              </button>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                autoFocus
                aria-label={labels.close}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#38332f] text-[#fafaf9] transition-colors hover:bg-[#221e1b]"
              >
                <CloseIcon />
              </button>
            </div>
          </div>

          <div className="relative flex min-h-[52vh] items-center justify-center overflow-auto bg-[#090807] sm:min-h-[64vh]">
            <div
              className={`relative aspect-[16/10] w-full max-w-[1080px] transition-transform duration-300 ease-out ${
                zoomed
                  ? "scale-150 cursor-zoom-out"
                  : "scale-100 cursor-zoom-in"
              }`}
              onClick={() => setZoomed((prev) => !prev)}
            >
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="(max-width: 768px) 94vw, 1080px"
                className="object-contain"
                priority
              />
            </div>

            {images.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={handlePrevious}
                  aria-label={labels.previous}
                  className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm border border-[#38332f] bg-[#0c0a09]/85 text-[#fafaf9] transition-colors hover:bg-[#221e1b] sm:left-5"
                >
                  <ChevronLeftIcon width={22} height={22} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={labels.next}
                  className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm border border-[#38332f] bg-[#0c0a09]/85 text-[#fafaf9] transition-colors hover:bg-[#221e1b] sm:right-5"
                >
                  <ChevronRightIcon width={22} height={22} />
                </button>
              </>
            ) : null}
          </div>

          <div className="flex flex-col gap-2 border-t border-[#292524] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-sm leading-relaxed text-[#e5e0d8]">
              {activeImage.caption}
            </p>
            <p className="shrink-0 text-xs text-[#a8a29e]">
              {labels.keyboardHint}
            </p>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

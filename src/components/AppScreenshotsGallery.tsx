"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { ALL_SCREENSHOTS } from "@/lib/kotaData";

interface AppScreenshotsGalleryProps {
  lightboxId: string | null;
  onOpenLightbox: (screenshotId: string) => void;
  onCloseLightbox: () => void;
}

export default function AppScreenshotsGallery({
  lightboxId,
  onOpenLightbox,
  onCloseLightbox,
}: AppScreenshotsGalleryProps) {
  const activeIndex = lightboxId
    ? ALL_SCREENSHOTS.findIndex((s) => s.id === lightboxId)
    : -1;
  const activeShot = activeIndex >= 0 ? ALL_SCREENSHOTS[activeIndex] : null;

  useEffect(() => {
    if (!activeShot) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseLightbox();
      } else if (e.key === "ArrowRight") {
        const nextIdx = (activeIndex + 1) % ALL_SCREENSHOTS.length;
        onOpenLightbox(ALL_SCREENSHOTS[nextIdx].id);
      } else if (e.key === "ArrowLeft") {
        const prevIdx =
          (activeIndex - 1 + ALL_SCREENSHOTS.length) % ALL_SCREENSHOTS.length;
        onOpenLightbox(ALL_SCREENSHOTS[prevIdx].id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeShot, activeIndex, onCloseLightbox, onOpenLightbox]);

  if (!activeShot) return null;

  const goPrev = () => {
    const prevIdx =
      (activeIndex - 1 + ALL_SCREENSHOTS.length) % ALL_SCREENSHOTS.length;
    onOpenLightbox(ALL_SCREENSHOTS[prevIdx].id);
  };

  const goNext = () => {
    const nextIdx = (activeIndex + 1) % ALL_SCREENSHOTS.length;
    onOpenLightbox(ALL_SCREENSHOTS[nextIdx].id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeShot.title}
      onClick={onCloseLightbox}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 sm:p-6 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0B0F17] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-3.5">
          <div className="min-w-0">
            <p className="text-xs font-mono text-slate-400">
              {activeIndex + 1} / {ALL_SCREENSHOTS.length} ·{" "}
              {activeShot.routeLabel}
            </p>
            <h3 className="truncate text-sm sm:text-base font-semibold text-white">
              {activeShot.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Capture précédente"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.1] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Capture suivante"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.1] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onCloseLightbox}
              aria-label="Fermer l'aperçu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.1] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 min-h-[300px] sm:min-h-[520px] bg-[#060A10]">
          <Image
            src={activeShot.src}
            alt={activeShot.alt}
            fill
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="object-contain p-3 sm:p-5"
          />
        </div>

        <div className="border-t border-white/[0.08] px-5 py-3.5 text-sm text-slate-300">
          {activeShot.caption}
        </div>
      </div>
    </div>
  );
}

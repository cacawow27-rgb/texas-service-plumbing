"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { X, ChevronLeft, ChevronRight, ZoomIn, Sparkles } from "lucide-react";
import { GALLERY_CATEGORIES, GALLERY_ITEMS, type GalleryItem } from "@/data/gallery";

export function PhotoGalleryClient({ items = GALLERY_ITEMS }: { items?: GalleryItem[] }) {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") || "all";
  const [activeCategory, setActiveCategory] = useState<string>(initialCat);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const paramCat = searchParams.get("category");
    if (paramCat && GALLERY_CATEGORIES.some((c) => c.slug === paramCat)) {
      setActiveCategory(paramCat);
    }
  }, [searchParams]);

  const filteredItems: GalleryItem[] =
    activeCategory === "all"
      ? items
      : items.filter((item) => item.categorySlug === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        <button
          type="button"
          onClick={() => {
            setActiveCategory("all");
            setLightboxIndex(null);
          }}
          className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
            activeCategory === "all"
              ? "bg-navy text-white shadow-xs"
              : "bg-surface text-ink hover:bg-slate-200"
          }`}
        >
          All Photos ({items.length})
        </button>

        {GALLERY_CATEGORIES.map((cat) => {
          const count = items.filter((i) => i.categorySlug === cat.slug).length;
          const active = activeCategory === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => {
                setActiveCategory(cat.slug);
                setLightboxIndex(null);
              }}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                active
                  ? "bg-secondary text-white shadow-xs"
                  : "bg-surface text-ink hover:bg-slate-200"
              }`}
            >
              {cat.name}
              {cat.subtitle ? ` (${cat.subtitle})` : ""} ({count})
            </button>
          );
        })}
      </div>

      {/* Before & After Highlight Banner when viewing Bathtub Valve Replacement */}
      {activeCategory === "bathtub-valve-replacement" && (
        <div className="mb-6 rounded-xl bg-surface border border-secondary/30 p-4 flex items-center gap-3 text-sm text-navy">
          <Sparkles className="h-5 w-5 text-accent shrink-0" />
          <p>
            <strong>Before &amp; After Showcase:</strong> Original bathtub valve replacement
            photographs from Texas Service Plumbing. Click any image to inspect full resolution.
          </p>
        </div>
      )}

      {/* Responsive Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {filteredItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group text-left rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs hover:shadow-md transition-all cursor-pointer"
          >
            <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/30 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 rounded-full bg-white/95 text-navy text-xs font-bold px-3 py-1.5 shadow">
                  <ZoomIn className="h-3.5 w-3.5" />
                  <span>Zoom</span>
                </span>
              </div>
              {item.isBeforeAfter && (
                <span className="absolute top-2.5 left-2.5 rounded bg-accent text-navy text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 shadow">
                  Before &amp; After
                </span>
              )}
            </div>
            <div className="p-3.5">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-secondary">
                {item.categoryName}
              </span>
              <p className="text-sm font-bold text-navy mt-0.5 truncate">{item.title}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="animate-modal-in relative max-w-5xl w-full flex flex-col items-center pt-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-0 right-0 p-2 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>

            <div className="relative w-full flex items-center justify-center">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="absolute left-2 sm:-left-12 p-2.5 rounded-full bg-white/15 hover:bg-white/30 text-white cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[78vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-2 sm:-right-12 p-2.5 rounded-full bg-white/15 hover:bg-white/30 text-white cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            <div className="mt-4 text-center text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-accent">
                {activeItem.categoryName} · {lightboxIndex + 1} / {filteredItems.length}
              </p>
              <p className="text-base font-bold mt-0.5">{activeItem.title}</p>
              <p className="text-xs text-slate-300 mt-1">{activeItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

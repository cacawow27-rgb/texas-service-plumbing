import type { Metadata } from "next";
import { Suspense } from "react";
import { PhotoGalleryClient } from "@/components/PhotoGalleryClient";
import { CTABanner } from "@/components/CTABanner";
import { getAllGalleryItems } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Work Photo Gallery",
  description:
    "Browse real plumbing project photographs from Texas Service Plumbing: gas pipe work, drain reparations, water leaks, drain cleaning, bathtub valve replacement before & after, and more.",
};

export default async function PhotoGalleryPage() {
  const items = await getAllGalleryItems();

  return (
    <>
      <section className="bg-navy text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">
            Real Field Work
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
            Work Photo Gallery
          </h1>
          <p className="text-slate-200 text-lg mt-4 max-w-2xl leading-relaxed">
            Explore actual plumbing repair and installation photographs from Texas Service
            Plumbing across Farmers Branch and North Texas.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={<div className="py-12 text-center text-slate-500">Loading gallery...</div>}
          >
            <PhotoGalleryClient items={items} />
          </Suspense>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

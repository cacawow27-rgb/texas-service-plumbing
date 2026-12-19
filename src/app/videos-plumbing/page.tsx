import type { Metadata } from "next";
import { Youtube } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { VideoGalleryClient } from "@/components/VideoGalleryClient";
import { CTABanner } from "@/components/CTABanner";
import { getAllVideos } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Plumbing Videos",
  description:
    "Watch plumbing repair, water heater, and sewer line videos from Texas Service Plumbing in Farmers Branch, TX.",
};

export default async function VideosPlumbingPage() {
  const videos = await getAllVideos();

  return (
    <>
      <section className="bg-navy text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              Texas Service Plumbing Channel
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
              Plumbing Videos
            </h1>
            <p className="text-slate-200 text-lg mt-4 max-w-2xl leading-relaxed">
              See real plumbing issues, water heater work, and sewer diagnostics from our field
              team.
            </p>
          </div>
          <a
            href={BUSINESS_INFO.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2.5 text-sm font-bold text-white shrink-0"
          >
            <Youtube className="h-4 w-4 text-accent" />
            <span>Visit YouTube Channel</span>
          </a>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <VideoGalleryClient videos={videos} />
        </div>
      </section>

      <CTABanner />
    </>
  );
}

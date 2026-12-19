"use client";

import { useState } from "react";
import { Play, X } from "lucide-react";
import { VIDEOS, type VideoItem } from "@/data/videos";

export function VideoGalleryClient({ videos = VIDEOS }: { videos?: VideoItem[] }) {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((vid) => (
          <div
            key={vid.id}
            className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <button
                type="button"
                onClick={() => setActiveVideo(vid)}
                className="relative w-full aspect-video bg-navy overflow-hidden block cursor-pointer"
                aria-label={`Play video: ${vid.title}`}
              >
                <img
                  src={vid.thumbnail}
                  alt={vid.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-navy/30 group-hover:bg-navy/45 transition-colors flex items-center justify-center">
                  <span className="h-14 w-14 rounded-full bg-accent text-navy flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <Play className="h-6 w-6 fill-current ml-0.5" />
                  </span>
                </div>
              </button>
              <div className="p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                  {vid.category}
                </span>
                <h3 className="text-lg font-extrabold text-navy mt-1">{vid.title}</h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {vid.description}
                </p>
              </div>
            </div>
            <div className="px-5 pb-5">
              <button
                type="button"
                onClick={() => setActiveVideo(vid)}
                className="inline-flex items-center gap-2 text-sm font-bold text-secondary hover:text-navy cursor-pointer"
              >
                <Play className="h-4 w-4" />
                <span>Watch Video</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="animate-modal-in relative w-full max-w-4xl bg-navy rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 text-white">
              <h3 className="font-bold text-base truncate pr-4">{activeVideo.title}</h3>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

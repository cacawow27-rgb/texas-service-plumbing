"use client";

import { Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { trackCallClick } from "@/lib/analytics";

export function StickyMobileCTA() {
  return (
    <div className="no-print fixed bottom-0 inset-x-0 z-40 md:hidden bg-navy/95 backdrop-blur border-t border-white/15 px-3 py-2.5 shadow-2xl">
      <a
        href={BUSINESS_INFO.phoneHref}
        onClick={() => trackCallClick("sticky_mobile_bar")}
        className="flex items-center justify-center gap-2 w-full rounded-lg bg-accent hover:bg-accent-hover text-navy font-bold text-sm py-3 px-4 shadow-md transition-colors"
      >
        <Phone className="h-4 w-4 shrink-0" />
        <span>Call Now — {BUSINESS_INFO.phone}</span>
      </a>
    </div>
  );
}

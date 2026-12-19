"use client";

import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { trackCallClick } from "@/lib/analytics";

interface Props {
  title?: string;
  subtitle?: string;
}

export function CTABanner({
  title = "Need a Reliable Plumber?",
  subtitle = "Call (214) 524-9869 or request a free estimate for residential and small-business plumbing in Farmers Branch and North Texas.",
}: Props) {
  return (
    <section className="bg-navy text-white py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="max-w-2xl text-center lg:text-left">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
            {title}
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3.5 shrink-0 w-full sm:w-auto">
          <a
            href={BUSINESS_INFO.phoneHref}
            onClick={() => trackCallClick("cta_banner")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-accent hover:bg-accent-hover text-navy font-bold px-6 py-3.5 text-base shadow-lg transition-colors"
          >
            <Phone className="h-5 w-5" />
            <span>Call {BUSINESS_INFO.phone}</span>
          </a>
          <Link
            href="/contact-us#estimate-form"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-6 py-3.5 text-base transition-colors"
          >
            <span>Get a Free Estimate</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

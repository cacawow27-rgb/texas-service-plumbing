import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Award, CheckCircle2, Phone, ArrowRight, Building2, Home } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { GALLERY_ITEMS } from "@/data/gallery";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Texas Service Plumbing in Farmers Branch, TX. Over 10 years of experience providing licensed, insured, and bonded residential and small-business plumbing services.",
};

export default function AboutUsPage() {
  const samplePhotos = GALLERY_ITEMS.slice(0, 6);

  return (
    <>
      <section className="bg-navy text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">
            Farmers Branch, Texas
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2 max-w-3xl">
            About Texas Service Plumbing
          </h1>
          <p className="text-slate-200 text-lg mt-4 max-w-2xl leading-relaxed">
            {BUSINESS_INFO.description}
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy">
                Our Commitment to Quality &amp; Affordability
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                {BUSINESS_INFO.mission}
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                With over 10 years of experience, our licensed, insured, and bonded professionals
                provide exceptional work that meets the highest industry standards. Whether you
                need general repairs for a leaky faucet, have an issue with your water heater, or
                need a line repaired, we stand behind the quality of our work.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl bg-surface p-4 border border-slate-200">
                  <Home className="h-5 w-5 text-secondary mb-2" />
                  <h3 className="font-bold text-navy text-sm">Residential Plumbing</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Dependable repairs, leak detection, drain cleaning, and fixture installations
                    for North Texas homeowners.
                  </p>
                </div>
                <div className="rounded-xl bg-surface p-4 border border-slate-200">
                  <Building2 className="h-5 w-5 text-secondary mb-2" />
                  <h3 className="font-bold text-navy text-sm">Small Business Plumbing</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Responsive plumbing maintenance, drain jetting, and equipment hookups for
                    local commercial properties.
                  </p>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent hover:bg-accent-hover text-navy font-bold px-5 py-3 text-sm transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {BUSINESS_INFO.phone}</span>
                </a>
                <Link
                  href="/our-services"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white font-bold px-5 py-3 text-sm transition-colors"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                <img
                  src={BUSINESS_INFO.vanImagePath}
                  alt="Texas Service Plumbing service vehicle"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-surface border border-slate-200 p-4">
                  <Award className="h-5 w-5 text-secondary mx-auto mb-1" />
                  <p className="text-xs font-extrabold text-navy">10+ Years Experience</p>
                </div>
                <div className="rounded-xl bg-surface border border-slate-200 p-4">
                  <ShieldCheck className="h-5 w-5 text-secondary mx-auto mb-1" />
                  <p className="text-xs font-extrabold text-navy">Licensed &amp; Insured</p>
                </div>
                <div className="rounded-xl bg-surface border border-slate-200 p-4">
                  <CheckCircle2 className="h-5 w-5 text-secondary mx-auto mb-1" />
                  <p className="text-xs font-extrabold text-navy">Free Estimates</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy">
                Real Project Photographs
              </h2>
              <p className="text-slate-600 mt-1 text-sm sm:text-base">
                Examples of our plumbing repairs and installations across North Texas.
              </p>
            </div>
            <Link
              href="/photo-gallery"
              className="text-sm font-bold text-secondary hover:text-navy inline-flex items-center gap-1"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {samplePhotos.map((p) => (
              <div
                key={p.id}
                className="rounded-xl overflow-hidden border border-slate-200 bg-white aspect-[4/3]"
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

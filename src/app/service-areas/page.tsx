import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, Phone } from "lucide-react";
import { SERVICE_LOCATIONS } from "@/data/locations";
import { BUSINESS_INFO } from "@/data/business";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Service Areas in North Texas",
  description:
    "Texas Service Plumbing serves Farmers Branch, Carrollton, Dallas, Coppell, Addison, University Park, Highland Park, Irving, Grapevine, Lewisville, Richardson, Frisco, Plano, and Garland.",
};

export default function ServiceAreasPage() {
  const mapQuery = encodeURIComponent(
    `${BUSINESS_INFO.name}, ${BUSINESS_INFO.address.full}`
  );

  return (
    <>
      <section className="bg-navy text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">
            North Texas Coverage
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
            Service Areas
          </h1>
          <p className="text-slate-200 text-lg mt-4 max-w-2xl leading-relaxed">
            Based in Farmers Branch, TX, Texas Service Plumbing serves Carrollton and 12
            surrounding North Texas communities with residential and small-business plumbing
            services.
          </p>
        </div>
      </section>

      {/* Interactive Map + Location Info */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-surface">
              <iframe
                title="Texas Service Plumbing Farmers Branch Map"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="w-full h-[380px] sm:h-[440px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="lg:col-span-5 rounded-2xl bg-surface border border-slate-200 p-6 sm:p-8 space-y-4">
              <h2 className="text-2xl font-extrabold text-navy">
                Our Farmers Branch Headquarters
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {BUSINESS_INFO.name}
                <br />
                {BUSINESS_INFO.address.street}
                <br />
                {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state}{" "}
                {BUSINESS_INFO.address.zip}
              </p>
              <div className="pt-2 space-y-2.5">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-accent hover:bg-accent-hover text-navy font-bold py-3 px-4 text-sm transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {BUSINESS_INFO.phone}</span>
                </a>
                <Link
                  href="/contact-us#estimate-form"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white font-bold py-3 px-4 text-sm transition-colors"
                >
                  <span>Request a Free Estimate</span>
                </Link>
              </div>
            </div>
          </div>

          {/* All 14 Cities Grid */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-6">
              Cities We Serve
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICE_LOCATIONS.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/service-areas/${loc.slug}`}
                  className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-secondary hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 text-lg font-extrabold text-navy group-hover:text-secondary">
                        <MapPin className="h-4 w-4 text-accent shrink-0" />
                        <span>{loc.name}, TX</span>
                      </span>
                      {loc.isHomeBase && (
                        <span className="text-[11px] font-bold uppercase tracking-wider bg-accent/20 text-navy px-2 py-0.5 rounded">
                          Home Base
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-slate-500 mb-2">{loc.county}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{loc.summary}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-secondary mt-4 pt-3 border-t border-slate-100">
                    <span>Plumbing in {loc.name}</span>
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

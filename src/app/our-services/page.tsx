import type { Metadata } from "next";
import Link from "next/link";
import {
  Droplets,
  Waves,
  Flame,
  Wrench,
  Bath,
  Hammer,
  ArrowRight,
  Phone,
} from "lucide-react";
import { SERVICE_CATEGORIES, getServicesByCategory } from "@/data/services";
import { BUSINESS_INFO } from "@/data/business";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Our Plumbing Services",
  description:
    "Complete residential and small-business plumbing services in Farmers Branch & North Texas: leak detection, drain cleaning, hydro jetting, water heaters, copper & PVC piping, and fixture hookups.",
};

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Droplets,
  Waves,
  Flame,
  Wrench,
  Bath,
  Hammer,
};

export default function OurServicesPage() {
  return (
    <>
      <section className="bg-navy text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">
            Residential &amp; Small Business
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
            Our Plumbing Services
          </h1>
          <p className="text-slate-200 text-lg mt-4 max-w-2xl leading-relaxed">
            Texas Service Plumbing in Farmers Branch, TX offers a full range of residential and
            small-business plumbing repair and installation services.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-lg bg-accent hover:bg-accent-hover text-navy font-bold px-5 py-3 text-sm transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>Call {BUSINESS_INFO.phone}</span>
            </a>
            <Link
              href="/contact-us#estimate-form"
              className="inline-flex items-center gap-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-5 py-3 text-sm transition-colors"
            >
              <span>Request a Free Estimate</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Category Quick Jump Bar */}
      <div className="bg-surface border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-2">
          {SERVICE_CATEGORIES.map((cat) => (
            <a
              key={cat.slug}
              href={`#${cat.slug}`}
              className="rounded-full bg-white border border-slate-200 hover:border-secondary px-3.5 py-1.5 text-xs font-bold text-navy hover:text-secondary transition-colors"
            >
              {cat.name}
            </a>
          ))}
        </div>
      </div>

      {/* Categorized Service Catalog */}
      <section className="py-14 bg-white space-y-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {SERVICE_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.iconName] ?? Wrench;
            const items = getServicesByCategory(cat.slug);
            return (
              <div key={cat.slug} id={cat.slug} className="scroll-mt-28">
                <div className="flex items-start gap-3.5 mb-6 pb-4 border-b border-slate-200">
                  <div className="p-3 rounded-xl bg-surface text-secondary shrink-0">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-extrabold text-navy">{cat.name}</h2>
                    <p className="text-slate-600 text-sm sm:text-base mt-1">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((service) => (
                    <div
                      key={service.slug}
                      className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                          <img
                            src={service.image}
                            alt={service.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-5">
                          <h3 className="text-lg font-extrabold text-navy mb-2">
                            {service.title}
                          </h3>
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {service.shortDescription}
                          </p>
                        </div>
                      </div>
                      <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center gap-1 text-sm font-bold text-secondary hover:text-navy"
                        >
                          <span>Learn More</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link
                          href={`/contact-us?service=${encodeURIComponent(service.title)}#estimate-form`}
                          className="text-xs font-bold text-navy bg-accent/90 hover:bg-accent rounded-md px-3 py-1.5 transition-colors"
                        >
                          Free Estimate
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CTABanner />
    </>
  );
}

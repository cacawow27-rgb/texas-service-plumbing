import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Phone, ArrowRight, CheckCircle2, ArrowLeft } from "lucide-react";
import { SERVICE_LOCATIONS, getLocationBySlug } from "@/data/locations";
import { getServiceBySlug } from "@/data/services";
import { BUSINESS_INFO } from "@/data/business";
import { CTABanner } from "@/components/CTABanner";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICE_LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) return { title: "Location Not Found" };

  return {
    title: `Plumber in ${loc.name}, TX | Plumbing Services`,
    description: `Reliable residential and small-business plumbing services in ${loc.name}, TX by Texas Service Plumbing. Over 10 years of experience. Licensed, insured & bonded. Free estimates: ${BUSINESS_INFO.phone}.`,
    alternates: {
      canonical: `/service-areas/${loc.slug}`,
    },
  };
}

export default async function LocationDetailPage({ params }: Props) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) notFound();

  const featuredServices = loc.featuredServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <section className="bg-navy text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/service-areas"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-accent mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All North Texas Service Areas</span>
          </Link>
          <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-wider">
            <MapPin className="h-4 w-4" />
            <span>{loc.county}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
            Plumbing Services in {loc.name}, TX
          </h1>
          <p className="text-slate-200 text-lg mt-4 max-w-2xl leading-relaxed">
            {loc.summary}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-lg bg-accent hover:bg-accent-hover text-navy font-bold px-6 py-3.5 text-sm transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>Call {BUSINESS_INFO.phone}</span>
            </a>
            <Link
              href={`/contact-us?city=${encodeURIComponent(loc.name)}#estimate-form`}
              className="inline-flex items-center gap-2 rounded-lg bg-secondary hover:bg-secondary-dark text-white font-bold px-6 py-3.5 text-sm transition-colors"
            >
              <span>Request a Free Estimate in {loc.name}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl font-extrabold text-navy">
              Local Plumbing Expertise for {loc.name} Homes &amp; Small Businesses
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">{loc.localNotes}</p>

            <div>
              <h3 className="text-lg font-extrabold text-navy mb-3">
                Common Plumbing Requests in {loc.name}
              </h3>
              <ul className="space-y-2.5">
                {loc.commonNeeds.map((need) => (
                  <li key={need} className="flex items-start gap-2.5 text-ink text-sm sm:text-base">
                    <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <span>{need}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4">
              <h3 className="text-lg font-extrabold text-navy mb-4">
                Popular Services in {loc.name}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {featuredServices.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="rounded-xl border border-slate-200 p-4 hover:border-secondary hover:shadow-sm transition-all"
                  >
                    <h4 className="font-bold text-navy text-sm mb-1">{s.title}</h4>
                    <span className="text-xs font-bold text-secondary inline-flex items-center gap-1">
                      <span>Learn More</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-surface">
              <iframe
                title={`Map of ${loc.name}, TX`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  `${loc.name}, TX`
                )}&output=embed`}
                className="w-full h-[360px] border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

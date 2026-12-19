import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Phone, ArrowRight, CheckCircle2, AlertTriangle, ShieldCheck, ArrowLeft } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { BUSINESS_INFO } from "@/data/business";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CTABanner } from "@/components/CTABanner";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} in Farmers Branch, TX`,
    description: `${service.shortDescription} Licensed, insured & bonded plumbers serving Farmers Branch and North Texas. Free estimates: ${BUSINESS_INFO.phone}.`,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = service.relatedSlugs
    .map((rs) => getServiceBySlug(rs))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <section className="bg-navy text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/our-services"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-accent mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-accent">
                {service.categoryName}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                {service.title}
              </h1>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                {service.fullDescription}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent hover:bg-accent-hover text-navy font-bold px-6 py-3.5 text-sm sm:text-base transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now — {BUSINESS_INFO.phone}</span>
                </a>
                <Link
                  href={`/contact-us?service=${encodeURIComponent(service.title)}#estimate-form`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-secondary hover:bg-secondary-dark text-white font-bold px-6 py-3.5 text-sm sm:text-base transition-colors"
                >
                  <span>Request a Free Estimate</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15 shadow-2xl aspect-[4/3] bg-navy-light">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            {/* Common Problems */}
            <div>
              <h2 className="text-2xl font-extrabold text-navy mb-4">
                Common Problems Customers Experience
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {service.commonProblems.map((prob) => (
                  <div
                    key={prob}
                    className="flex items-start gap-3 rounded-xl bg-surface border border-slate-200 p-4"
                  >
                    <AlertTriangle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-ink">{prob}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* How It Works */}
            <div>
              <h2 className="text-2xl font-extrabold text-navy mb-4">
                How {service.title} Works
              </h2>
              <ol className="space-y-3">
                {service.howItWorks.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <span className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-navy text-white text-xs font-extrabold shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-sm sm:text-base text-ink pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Benefits */}
            <div>
              <h2 className="text-2xl font-extrabold text-navy mb-4">
                Benefits of Professional Plumbing Assistance
              </h2>
              <ul className="space-y-2.5">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm sm:text-base text-ink">
                    <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQs */}
            {service.faqs.length > 0 && (
              <div>
                <h2 className="text-2xl font-extrabold text-navy mb-4">
                  Frequently Asked Questions
                </h2>
                <FAQAccordion items={service.faqs} />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-surface border border-slate-200 p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-secondary">
                <ShieldCheck className="h-4 w-4" />
                <span>Licensed, Insured &amp; Bonded</span>
              </div>
              <h3 className="text-xl font-extrabold text-navy">
                Schedule {service.title}
              </h3>
              <p className="text-sm text-slate-600">
                Serving Farmers Branch, Carrollton, and North Texas homes and small businesses.
                Free estimates available.
              </p>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-accent hover:bg-accent-hover text-navy font-bold py-3 px-4 text-sm transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>Call {BUSINESS_INFO.phone}</span>
              </a>
              <Link
                href={`/contact-us?service=${encodeURIComponent(service.title)}#estimate-form`}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white font-bold py-3 px-4 text-sm transition-colors"
              >
                <span>Request a Free Estimate</span>
              </Link>
            </div>

            {related.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-extrabold text-navy mb-3">Related Services</h3>
                <ul className="space-y-2.5">
                  {related.map((rel) => (
                    <li key={rel.slug}>
                      <Link
                        href={`/services/${rel.slug}`}
                        className="flex items-center justify-between text-sm font-semibold text-ink hover:text-secondary py-1.5 border-b border-slate-100 last:border-0"
                      >
                        <span>{rel.title}</span>
                        <ArrowRight className="h-4 w-4 shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

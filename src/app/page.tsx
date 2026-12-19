import Link from "next/link";
import {
  Phone,
  ArrowRight,
  ShieldCheck,
  Award,
  CheckCircle2,
  FileText,
  Droplets,
  Waves,
  Flame,
  Wrench,
  Bath,
  Hammer,
  MapPin,
  ExternalLink,
  MessageSquareQuote,
} from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { SERVICE_CATEGORIES, SERVICES } from "@/data/services";
import { SERVICE_LOCATIONS } from "@/data/locations";
import { GALLERY_ITEMS } from "@/data/gallery";
import { GENERAL_FAQS } from "@/data/faqs";
import { VERIFIED_REVIEWS } from "@/data/reviews";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CTABanner } from "@/components/CTABanner";
import { Reveal } from "@/components/Reveal";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Droplets,
  Waves,
  Flame,
  Wrench,
  Bath,
  Hammer,
};

export default function HomePage() {
  const featuredProjects = [
    GALLERY_ITEMS.find((i) => i.categorySlug === "gas-pipe"),
    GALLERY_ITEMS.find((i) => i.categorySlug === "drain-reparations"),
    GALLERY_ITEMS.find((i) => i.categorySlug === "water-leaks"),
    GALLERY_ITEMS.find((i) => i.categorySlug === "drain-cleaning"),
    GALLERY_ITEMS.find((i) => i.categorySlug === "reparations"),
    GALLERY_ITEMS.find((i) => i.categorySlug === "bathtub-valve-replacement"),
  ].filter(Boolean);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="animate-hero-up inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-accent">
                <ShieldCheck className="h-4 w-4" />
                <span>Farmers Branch, TX · Licensed, Insured &amp; Bonded</span>
              </div>

              <h1 className="animate-hero-up-delay-1 text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
                Keeping Your Plumbing Running Right
              </h1>

              <p className="animate-hero-up-delay-1 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                Reliable residential and small business plumbing services in Farmers Branch and
                surrounding North Texas communities. Quality workmanship, affordable solutions, and
                over 10 years of experience.
              </p>

              <div className="animate-hero-up-delay-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-accent hover:bg-accent-hover hover:-translate-y-0.5 text-navy font-bold px-6 py-3.5 text-base shadow-lg transition-all duration-200"
                >
                  <Phone className="h-5 w-5" />
                  <span>Call Now — {BUSINESS_INFO.phone}</span>
                </a>
                <Link
                  href="/contact-us#estimate-form"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-secondary hover:bg-secondary-dark hover:-translate-y-0.5 text-white font-bold px-6 py-3.5 text-base shadow-lg transition-all duration-200"
                >
                  <span>Get a Free Estimate</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <p className="animate-hero-up-delay-2 text-xs text-slate-300">
                Open Mon–Fri 8:00 AM – 8:00 PM · Sat 8:00 AM – 5:30 PM · Sun Closed
              </p>
            </div>

            <div className="lg:col-span-6 animate-hero-card">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-navy-light group">
                <img
                  src={BUSINESS_INFO.vanImagePath}
                  alt="Texas Service Plumbing service van in Farmers Branch, Texas"
                  className="w-full h-[300px] sm:h-[400px] object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-navy/90 via-navy/50 to-transparent p-5">
                  <p className="text-sm font-bold text-white">
                    Serving Farmers Branch, Carrollton &amp; 12+ North Texas Cities
                  </p>
                  <p className="text-xs text-slate-200">
                    3071 Longmeade Dr, Farmers Branch, TX 75234
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST BAR */}
      <section className="bg-surface border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Award,
                title: "Over 10 Years of Experience",
                desc: "Proven residential & small-business plumbing expertise.",
              },
              {
                icon: ShieldCheck,
                title: "Licensed, Insured & Bonded",
                desc: "Work performed to the highest industry standards.",
              },
              {
                icon: CheckCircle2,
                title: "Quality Workmanship",
                desc: "We get the job done right the first time.",
              },
              {
                icon: FileText,
                title: "Free Estimates",
                desc: "Clear, upfront estimates at affordable rates.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3.5 bg-white rounded-xl p-4 border border-slate-200/80 shadow-xs"
              >
                <div className="p-2.5 rounded-lg bg-secondary/10 text-secondary shrink-0">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-navy">{item.title}</h2>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Complete Plumbing Solutions
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-navy mt-1">
                Our Plumbing Services
              </h2>
              <p className="text-slate-600 mt-2 text-base">
                From water leak detection and camera drain inspections to water heaters, copper/PVC
                piping, and fixture hookups.
              </p>
            </div>
            <Link
              href="/our-services"
              className="inline-flex items-center gap-2 text-sm font-bold text-secondary hover:text-navy transition-colors shrink-0"
            >
              <span>Explore All {SERVICES.length} Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_CATEGORIES.map((cat, idx) => {
              const Icon = CATEGORY_ICONS[cat.iconName] ?? Wrench;
              const catServices = SERVICES.filter((s) => s.categorySlug === cat.slug);
              return (
                <Reveal key={cat.slug} delayMs={idx * 70}>
                  <div className="group h-full rounded-xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-secondary/40 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex p-3 rounded-xl bg-surface text-secondary group-hover:bg-secondary group-hover:text-white transition-colors mb-4">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-extrabold text-navy mb-2">{cat.name}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {cat.description}
                    </p>
                    <ul className="space-y-1.5 mb-5">
                      {catServices.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            className="text-sm font-medium text-ink hover:text-secondary flex items-center gap-1.5"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                            <span>{s.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={`/our-services#${cat.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-secondary hover:text-navy pt-3 border-t border-slate-100"
                  >
                    <span>View {cat.name}</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. ABOUT TEXAS SERVICE PLUMBING & WHY CHOOSE US */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-white">
                <img
                  src={BUSINESS_INFO.heroWrenchImagePath}
                  alt="Honest and reliable plumbing repair services by Texas Service Plumbing"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                About Texas Service Plumbing
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-navy">
                Honest, Reliable Plumbing Repairs Built to Last
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                {BUSINESS_INFO.description}
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                {BUSINESS_INFO.mission}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "Over 10 years of experience",
                  "Licensed, insured and bonded",
                  "Residential & small business",
                  "Affordable rates & free estimates",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2 text-sm font-bold text-navy">
                    <CheckCircle2 className="h-4 w-4 text-secondary shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  href="/about-us"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white font-bold px-5 py-3 text-sm transition-colors"
                >
                  <span>More About Our Company</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/coupon"
                  className="inline-flex items-center gap-2 rounded-lg bg-white border border-slate-300 hover:border-secondary text-navy font-bold px-5 py-3 text-sm transition-colors"
                >
                  <span>View Current Coupons</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED PROJECTS (ORIGINAL GALLERY PHOTOS) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Real Field Work
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-navy mt-1">
                Featured Plumbing Projects
              </h2>
              <p className="text-slate-600 mt-2 text-base">
                Browse actual project photographs from our work across Farmers Branch and North
                Texas.
              </p>
            </div>
            <Link
              href="/photo-gallery"
              className="inline-flex items-center gap-2 text-sm font-bold text-secondary hover:text-navy shrink-0"
            >
              <span>View Full Gallery ({GALLERY_ITEMS.length} Photos)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((item, idx) =>
              item ? (
                <Reveal key={item.id} delayMs={idx * 60}>
                  <Link
                    href={`/photo-gallery?category=${item.categorySlug}`}
                    className="group block rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                          {item.categoryName}
                        </span>
                        <p className="text-sm font-bold text-navy mt-0.5">{item.title}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-secondary group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                </Reveal>
              ) : null
            )}
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section className="py-16 sm:py-20 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              Simple Process
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold mt-1">How It Works</h2>
            <p className="text-slate-300 mt-2 text-base">
              Getting reliable plumbing help in Farmers Branch and North Texas is straightforward.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Contact the Company",
                desc: "Call (214) 524-9869 or reach out through our online contact form.",
              },
              {
                step: "02",
                title: "Describe the Problem",
                desc: "Tell us what plumbing repair, leak, drain, or installation you need—and attach photos if helpful.",
              },
              {
                step: "03",
                title: "Request an Estimate",
                desc: "Receive a free estimate with clear, affordable options.",
              },
              {
                step: "04",
                title: "Arrange the Service",
                desc: "Schedule your appointment during our Mon–Sat operating hours and let our licensed team handle the rest.",
              },
            ].map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 80}>
                <div className="h-full rounded-xl bg-white/5 border border-white/10 hover:border-accent/50 hover:-translate-y-1 transition-all duration-300 p-6">
                  <span className="inline-block text-xs font-extrabold text-navy bg-accent rounded-md px-2.5 py-1 mb-4">
                    STEP {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SERVICE AREAS */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                North Texas Coverage
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-navy mt-1">
                Areas We Serve
              </h2>
              <p className="text-slate-600 mt-2 text-base">
                Based in Farmers Branch, TX, we proudly serve Carrollton and surrounding North
                Texas communities.
              </p>
            </div>
            <Link
              href="/service-areas"
              className="inline-flex items-center gap-2 text-sm font-bold text-secondary hover:text-navy shrink-0"
            >
              <span>View Interactive Map &amp; Areas</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {SERVICE_LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                href={`/service-areas/${loc.slug}`}
                className="flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-3.5 py-3 text-sm font-bold text-navy hover:border-secondary hover:text-secondary shadow-xs transition-colors"
              >
                <MapPin className="h-4 w-4 text-accent shrink-0" />
                <span className="truncate">{loc.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CUSTOMER REVIEWS & VERIFIED PROFILES */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary">
              Verified Profiles
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-navy mt-1">
              Customer Reviews &amp; Directory Listings
            </h2>
            <p className="text-slate-600 mt-2 text-base">
              We publish only genuine, verifiable customer feedback. Read our profiles on trusted
              local directories.
            </p>
          </div>

          {VERIFIED_REVIEWS.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {VERIFIED_REVIEWS.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-xl border border-slate-200 bg-surface p-6"
                >
                  <p className="text-sm text-ink leading-relaxed mb-4">&ldquo;{rev.text}&rdquo;</p>
                  <div className="text-xs font-bold text-navy">
                    {rev.author} · {rev.location} ({rev.source})
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-surface p-6 sm:p-8 mb-8 text-center max-w-3xl mx-auto">
              <MessageSquareQuote className="h-8 w-8 text-secondary mx-auto mb-3" />
              <h3 className="text-lg font-extrabold text-navy mb-1">
                Read Verified Reviews on Our Official Directory Profiles
              </h3>
              <p className="text-sm text-slate-600">
                To ensure complete authenticity, check our verified listings on HomeAdvisor, Angi,
                Thumbtack, and Yelp below.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {BUSINESS_INFO.directories.map((dir) => (
              <a
                key={dir.name}
                href={dir.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 hover:border-secondary hover:shadow-sm transition-all"
              >
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-secondary bg-surface rounded px-2 py-0.5 mb-2">
                    {dir.badge}
                  </span>
                  <h4 className="font-extrabold text-navy text-base">{dir.name}</h4>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-secondary mt-3">
                  <span>Visit Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary">
              Common Questions
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-navy mt-1">
              Frequently Asked Questions
            </h2>
          </div>
          <FAQAccordion items={GENERAL_FAQS} />
        </div>
      </section>

      {/* 10. FINAL CALL TO ACTION */}
      <CTABanner />
    </>
  );
}

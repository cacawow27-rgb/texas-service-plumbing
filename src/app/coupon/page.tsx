import type { Metadata } from "next";
import Link from "next/link";
import { Scissors, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { PrintCouponsButton } from "@/components/PrintCouponsButton";
import { CTABanner } from "@/components/CTABanner";
import { getAllCoupons } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Plumbing Coupons & Specials",
  description:
    "View official Texas Service Plumbing coupons: Free Estimate, Save $45 on Any Plumbing Repair, and $50 Off New Customer Special.",
};

export default async function CouponPage() {
  const coupons = await getAllCoupons();
  return (
    <>
      <section className="no-print bg-navy text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              Special Offers
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
              Plumbing Coupons
            </h1>
            <p className="text-slate-200 text-lg mt-4 max-w-2xl leading-relaxed">
              Present these official Texas Service Plumbing coupons at the time of service.
            </p>
          </div>
          <PrintCouponsButton />
        </div>
      </section>

      <section className="py-14 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 gap-6">
            {coupons.map((coupon) => (
              <div
                key={coupon.id}
                className="relative rounded-2xl bg-white border-2 border-dashed border-secondary/60 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12"
              >
                {/* Left Brand Panel */}
                <div className="md:col-span-4 bg-navy text-white p-6 flex flex-col items-center justify-center text-center">
                  <img
                    src={BUSINESS_INFO.logoPath}
                    alt="Texas Service Plumbing"
                    className="h-20 w-auto bg-white rounded-xl p-2 mb-3"
                  />
                  <p className="text-xs font-bold text-slate-200">{BUSINESS_INFO.phone}</p>
                  <p className="text-[11px] text-slate-300">Farmers Branch, TX</p>
                </div>

                {/* Right Offer Panel */}
                <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-secondary">
                        <Scissors className="h-3.5 w-3.5" />
                        <span>Official Coupon</span>
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-500 bg-surface px-2.5 py-1 rounded">
                        {coupon.code}
                      </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-extrabold text-red-600 tracking-tight">
                      {coupon.headline}
                    </h2>
                    <p className="text-lg font-extrabold text-navy mt-1">
                      {coupon.subheadline}
                    </p>

                    <ul className="mt-4 space-y-1 text-xs sm:text-sm text-slate-600">
                      {coupon.conditions.map((cond) => (
                        <li key={cond}>{cond}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="no-print mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center gap-2 rounded-lg bg-accent hover:bg-accent-hover text-navy font-bold px-4 py-2 text-sm transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Call {BUSINESS_INFO.phone}</span>
                    </a>
                    <Link
                      href={`/contact-us?service=${encodeURIComponent(coupon.headline)}#estimate-form`}
                      className="inline-flex items-center gap-2 rounded-lg bg-surface hover:bg-slate-200 text-navy font-bold px-4 py-2 text-sm transition-colors"
                    >
                      <span>Mention Offer Online</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Original Coupon Image Reference */}
          <div className="no-print rounded-2xl bg-white border border-slate-200 p-6">
            <h3 className="text-base font-extrabold text-navy mb-2">
              Original Printable Coupon Sheet
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              Preserved from our original website for your convenience.
            </p>
            <img
              src="/assets/coupons/coupon-1.jpg"
              alt="Texas Service Plumbing original coupon sheet"
              className="max-w-md w-full rounded-xl border border-slate-200"
            />
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

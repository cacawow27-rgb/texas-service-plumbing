import type { Metadata } from "next";
import { Suspense } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { OpenStatusBadge } from "@/components/OpenStatusBadge";
import { ContactFormWrapper } from "@/components/ContactFormWrapper";

export const metadata: Metadata = {
  title: "Contact Us & Request a Free Estimate",
  description:
    "Contact Texas Service Plumbing in Farmers Branch, TX at (214) 524-9869 or texasserviceplumbing@hotmail.com. Request a free estimate online.",
};

export default function ContactUsPage() {
  const mapQuery = encodeURIComponent(
    `${BUSINESS_INFO.name}, ${BUSINESS_INFO.address.full}`
  );

  return (
    <>
      <section className="bg-navy text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">
            Find Us in Farmers Branch
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
            Contact Us
          </h1>
          <p className="text-slate-200 text-lg mt-4 max-w-2xl leading-relaxed">
            Contact Texas Service Plumbing in Farmers Branch, TX, for a free estimate on all your
            residential and small-business plumbing needs.
          </p>
        </div>
      </section>

      <section className="py-14 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Info, Hours, Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
              <div>
                <h2 className="text-xl font-extrabold text-navy">{BUSINESS_INFO.name}</h2>
                <div className="mt-2 bg-navy rounded-lg px-3 py-2 inline-block">
                  <OpenStatusBadge />
                </div>
              </div>

              <div className="space-y-4 text-sm text-ink">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-navy">Address</p>
                    <p className="text-slate-600">
                      {BUSINESS_INFO.address.street}
                      <br />
                      {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state}{" "}
                      {BUSINESS_INFO.address.zip}
                      <br />
                      {BUSINESS_INFO.address.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-navy">Phone</p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="text-base font-extrabold text-secondary hover:underline"
                    >
                      {BUSINESS_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-navy">Email</p>
                    <a
                      href={BUSINESS_INFO.emailHref}
                      className="font-semibold text-secondary hover:underline break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 font-extrabold text-navy text-sm mb-3">
                  <Clock className="h-4 w-4 text-secondary" />
                  <span>Business Hours (Farmers Branch Local Time)</span>
                </div>
                <dl className="space-y-1.5 text-sm">
                  {BUSINESS_INFO.hours.map((h) => (
                    <div
                      key={h.day}
                      className="flex justify-between py-1 border-b border-slate-50 last:border-0"
                    >
                      <dt className="font-semibold text-navy">{h.day}</dt>
                      <dd className={h.open ? "text-slate-600" : "text-slate-400 font-medium"}>
                        {h.display}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Google Map */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xs">
              <iframe
                title="Texas Service Plumbing Location Map"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="w-full h-[300px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Estimate / Contact Form */}
          <div id="estimate-form" className="lg:col-span-7 scroll-mt-28">
            <Suspense
              fallback={
                <div className="bg-white rounded-2xl border border-slate-200 p-8 text-slate-500">
                  Loading estimate form...
                </div>
              }
            >
              <ContactFormWrapper />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}

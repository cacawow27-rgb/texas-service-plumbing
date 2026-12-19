import type { Metadata } from "next";
import { ExternalLink, Facebook, Instagram, Youtube, Mail, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Find Us Online",
  description:
    "Find Texas Service Plumbing on HomeAdvisor, Angi, Thumbtack, Yelp, Google, Facebook, Instagram, and YouTube.",
};

export default function FindUsOnPage() {
  return (
    <>
      <section className="bg-navy text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">
            Verified Directories &amp; Social Profiles
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
            Find Us Online
          </h1>
          <p className="text-slate-200 text-lg mt-4 max-w-2xl leading-relaxed">
            Connect with Texas Service Plumbing across trusted home-service directories and
            official social media channels.
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Directories */}
          <div>
            <h2 className="text-2xl font-extrabold text-navy mb-6">
              Home Service Directories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {BUSINESS_INFO.directories.map((dir) => (
                <a
                  key={dir.name}
                  href={dir.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-md hover:border-secondary transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block text-xs font-bold uppercase tracking-wider bg-surface text-secondary px-2.5 py-1 rounded-md mb-3">
                      {dir.badge}
                    </span>
                    <h3 className="text-xl font-extrabold text-navy group-hover:text-secondary">
                      {dir.name}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {dir.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-secondary mt-5 pt-4 border-t border-slate-100">
                    <span>Open {dir.name} Listing</span>
                    <ExternalLink className="h-4 w-4" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Official Social Channels */}
          <div>
            <h2 className="text-2xl font-extrabold text-navy mb-6">
              Official Social Media Channels
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <a
                href={BUSINESS_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-surface p-5 hover:border-secondary transition-colors"
              >
                <div className="p-3 rounded-lg bg-navy text-white">
                  <Facebook className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-navy">Facebook</h3>
                  <p className="text-xs text-slate-600">facebook.com/txsserviceplumbing</p>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-surface p-5 hover:border-secondary transition-colors"
              >
                <div className="p-3 rounded-lg bg-navy text-white">
                  <Instagram className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-navy">Instagram</h3>
                  <p className="text-xs text-slate-600">@texasserviceplumbing</p>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-surface p-5 hover:border-secondary transition-colors"
              >
                <div className="p-3 rounded-lg bg-navy text-white">
                  <Youtube className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-navy">YouTube</h3>
                  <p className="text-xs text-slate-600">Texas Service Plumbing Channel</p>
                </div>
              </a>
            </div>
          </div>

          {/* Direct Contact Summary */}
          <div className="rounded-2xl bg-surface border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-extrabold text-navy">Direct Contact</h3>
              <p className="text-sm text-slate-600 mt-1">
                {BUSINESS_INFO.address.full}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg bg-accent hover:bg-accent-hover text-navy font-bold px-4 py-2.5 text-sm"
              >
                <Phone className="h-4 w-4" />
                <span>{BUSINESS_INFO.phone}</span>
              </a>
              <a
                href={BUSINESS_INFO.emailHref}
                className="inline-flex items-center gap-2 rounded-lg bg-white border border-slate-300 text-navy font-bold px-4 py-2.5 text-sm"
              >
                <Mail className="h-4 w-4" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

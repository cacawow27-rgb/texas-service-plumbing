import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube, ShieldCheck } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { SERVICE_CATEGORIES } from "@/data/services";

export function Footer() {
  return (
    <footer className="no-print bg-navy text-slate-200 pt-14 pb-24 md:pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={BUSINESS_INFO.logoPath}
                alt="Texas Service Plumbing"
                className="h-12 w-auto bg-white rounded-lg p-1"
              />
              <div>
                <h3 className="text-lg font-bold text-white">Texas Service Plumbing</h3>
                <p className="text-xs text-slate-300">Farmers Branch, TX</p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              {BUSINESS_INFO.description}
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent bg-white/5 border border-white/10 rounded-lg px-3 py-2 mb-5">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Licensed, Insured &amp; Bonded · 10+ Years Experience</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={BUSINESS_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Texas Service Plumbing on Facebook"
                className="p-2 rounded-lg bg-white/10 hover:bg-secondary text-white transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Texas Service Plumbing on Instagram"
                className="p-2 rounded-lg bg-white/10 hover:bg-secondary text-white transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Texas Service Plumbing on YouTube"
                className="p-2 rounded-lg bg-white/10 hover:bg-secondary text-white transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Plumbing Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/our-services#${cat.slug}`}
                    className="text-slate-300 hover:text-accent transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/our-services"
                  className="text-accent font-semibold hover:underline"
                >
                  View All Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about-us" className="text-slate-300 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/photo-gallery" className="text-slate-300 hover:text-accent transition-colors">
                  Work Photo Gallery
                </Link>
              </li>
              <li>
                <Link href="/videos-plumbing" className="text-slate-300 hover:text-accent transition-colors">
                  Plumbing Videos
                </Link>
              </li>
              <li>
                <Link href="/coupon" className="text-slate-300 hover:text-accent transition-colors">
                  Coupons &amp; Specials
                </Link>
              </li>
              <li>
                <Link href="/service-areas" className="text-slate-300 hover:text-accent transition-colors">
                  Service Areas
                </Link>
              </li>
              <li>
                <Link href="/find-us-on" className="text-slate-300 hover:text-accent transition-colors">
                  Find Us Online
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="text-slate-300 hover:text-accent transition-colors">
                  Contact &amp; Free Estimate
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Contact &amp; Hours
            </h4>
            <div className="space-y-3 text-sm text-slate-300 mb-5">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <span>
                  {BUSINESS_INFO.address.street}
                  <br />
                  {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.stateAbbr}{" "}
                  {BUSINESS_INFO.address.zip}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-accent shrink-0" />
                <a href={BUSINESS_INFO.phoneHref} className="font-semibold text-white hover:text-accent">
                  {BUSINESS_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-accent shrink-0" />
                <a href={BUSINESS_INFO.emailHref} className="hover:text-accent break-all">
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>
            <div className="bg-white/5 rounded-lg p-3 border border-white/10 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-white mb-1.5">
                <Clock className="h-3.5 w-3.5 text-accent" />
                <span>Business Hours</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Mon – Fri</span>
                <span>8:00 AM – 8:00 PM</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Saturday</span>
                <span>8:00 AM – 5:30 PM</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Sunday</span>
                <span>Closed</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved. Farmers Branch, Texas.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/map" className="hover:text-white transition-colors">
              Location Map
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

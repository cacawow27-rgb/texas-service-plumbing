"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  MapPin,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Clock,
} from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { SERVICE_CATEGORIES } from "@/data/services";
import { OpenStatusBadge } from "./OpenStatusBadge";
import { trackCallClick } from "@/lib/analytics";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about-us", label: "About Us" },
    { href: "/photo-gallery", label: "Gallery" },
    { href: "/videos-plumbing", label: "Videos" },
    { href: "/coupon", label: "Coupons" },
    { href: "/service-areas", label: "Service Areas" },
    { href: "/contact-us", label: "Contact" },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="no-print sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Information Bar */}
      <div className="bg-navy text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <MapPin className="h-3.5 w-3.5 text-accent shrink-0" />
              <span>Farmers Branch, TX &amp; North Texas</span>
            </span>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-300">
              <Clock className="h-3.5 w-3.5 text-accent shrink-0" />
              <span>Mon–Fri 8AM–8PM · Sat 8AM–5:30PM · Sun Closed</span>
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <div className="hidden sm:block">
              <OpenStatusBadge />
            </div>
            <a
              href={BUSINESS_INFO.phoneHref}
              onClick={() => trackCallClick("top_bar")}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-accent transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-accent" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 group"
            aria-label="Texas Service Plumbing Home"
          >
            <img
              src={BUSINESS_INFO.logoPath}
              alt="Texas Service Plumbing logo"
              className="h-12 w-auto object-contain"
            />
            <div className="leading-tight">
              <span className="block text-base sm:text-lg font-extrabold tracking-tight text-navy group-hover:text-secondary transition-colors">
                Texas Service Plumbing
              </span>
              <span className="block text-[11px] font-medium text-slate-500">
                Licensed · Insured · Bonded
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main Navigation">
            <Link
              href="/"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isActive("/")
                  ? "text-secondary bg-surface"
                  : "text-ink hover:text-secondary hover:bg-surface/60"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about-us"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isActive("/about-us")
                  ? "text-secondary bg-surface"
                  : "text-ink hover:text-secondary hover:bg-surface/60"
              }`}
            >
              About Us
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                href="/our-services"
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isActive("/our-services") || isActive("/services")
                    ? "text-secondary bg-surface"
                    : "text-ink hover:text-secondary hover:bg-surface/60"
                }`}
              >
                <span>Services</span>
                <ChevronDown className="h-4 w-4" />
              </Link>
              {servicesOpen && (
                <div className="absolute left-0 top-full pt-1 w-80 z-50">
                  <div className="rounded-xl bg-white shadow-xl border border-slate-200 p-2">
                    <Link
                      href="/our-services"
                      className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-surface text-navy font-bold text-sm hover:bg-secondary hover:text-white transition-colors mb-1"
                    >
                      <span>View All Plumbing Services</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    {SERVICE_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/our-services#${cat.slug}`}
                        className="block px-3 py-2 rounded-lg text-sm font-medium text-ink hover:bg-surface hover:text-secondary transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {navLinks.slice(2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isActive(link.href)
                    ? "text-secondary bg-surface"
                    : "text-ink hover:text-secondary hover:bg-surface/60"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link
              href="/contact-us#estimate-form"
              className="inline-flex items-center gap-2 rounded-lg bg-accent hover:bg-accent-hover text-navy font-bold text-sm px-4 py-2.5 shadow-sm transition-colors"
            >
              <span>Request an Estimate</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden inline-flex items-center justify-center p-2 rounded-lg text-navy hover:bg-surface transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 shadow-lg">
          <div className="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
            <div className="pb-3 mb-2 border-b border-slate-100 sm:hidden">
              <OpenStatusBadge />
            </div>
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-semibold text-ink hover:bg-surface"
            >
              Home
            </Link>
            <Link
              href="/about-us"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-semibold text-ink hover:bg-surface"
            >
              About Us
            </Link>
            <Link
              href="/our-services"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-semibold text-ink hover:bg-surface"
            >
              Our Services
            </Link>
            {navLinks.slice(2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-base font-semibold text-ink hover:bg-surface"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/find-us-on"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-semibold text-ink hover:bg-surface"
            >
              Find Us Online
            </Link>

            <div className="pt-3 mt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={BUSINESS_INFO.phoneHref}
                onClick={() => trackCallClick("mobile_menu")}
                className="flex items-center justify-center gap-2 rounded-lg bg-navy text-white font-bold text-sm py-3 px-4"
              >
                <Phone className="h-4 w-4 text-accent" />
                <span>Call {BUSINESS_INFO.phone}</span>
              </a>
              <Link
                href="/contact-us#estimate-form"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 rounded-lg bg-accent text-navy font-bold text-sm py-3 px-4"
              >
                <span>Request an Estimate</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

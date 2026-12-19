import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { BUSINESS_INFO } from "@/data/business";
import { SERVICE_LOCATIONS } from "@/data/locations";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.texasserviceplumbing.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Texas Service Plumbing | Plumber in Farmers Branch, TX & North Texas",
    template: "%s | Texas Service Plumbing",
  },
  description:
    "Texas Service Plumbing in Farmers Branch, TX offers reliable residential and small-business plumbing repair and installation. Over 10 years of experience. Licensed, insured & bonded. Free estimates: (214) 524-9869.",
  keywords: [
    "Plumber in Farmers Branch TX",
    "Plumbing Services Farmers Branch",
    "Drain Cleaning Farmers Branch",
    "Water Leak Detection Farmers Branch",
    "Water Heater Repair Farmers Branch",
    "Plumbing Repair Dallas TX",
    "Residential Plumbing North Texas",
    "Plumbing Company Carrollton TX",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: BUSINESS_INFO.name,
    title: "Texas Service Plumbing | Keeping Your Plumbing Running Right",
    description: BUSINESS_INFO.description,
    images: [
      {
        url: "/assets/hero/home-2.jpg",
        width: 1500,
        height: 1125,
        alt: "Texas Service Plumbing service van in Farmers Branch, TX",
      },
    ],
  },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: BUSINESS_INFO.name,
    url: siteUrl,
    telephone: "+1-214-524-9869",
    email: BUSINESS_INFO.email,
    image: `${siteUrl}${BUSINESS_INFO.vanImagePath}`,
    logo: `${siteUrl}${BUSINESS_INFO.logoPath}`,
    description: BUSINESS_INFO.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.street,
      addressLocality: BUSINESS_INFO.address.city,
      addressRegion: BUSINESS_INFO.address.stateAbbr,
      postalCode: BUSINESS_INFO.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS_INFO.address.lat,
      longitude: BUSINESS_INFO.address.lng,
    },
    areaServed: SERVICE_LOCATIONS.map((loc) => ({
      "@type": "City",
      name: `${loc.name}, TX`,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "08:00",
        closes: "17:30",
      },
    ],
    sameAs: [
      BUSINESS_INFO.social.facebook,
      BUSINESS_INFO.social.instagram,
      BUSINESS_INFO.social.youtube,
      ...BUSINESS_INFO.directories
        .filter((d) => d.name !== "Google")
        .map((d) => d.url),
    ],
  };

  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <AnalyticsScripts />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyMobileCTA />
      </body>
    </html>
  );
}

import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { SERVICE_LOCATIONS } from "@/data/locations";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.texasserviceplumbing.com";
  const now = new Date();

  const staticRoutes = [
    "",
    "/about-us",
    "/our-services",
    "/photo-gallery",
    "/videos-plumbing",
    "/coupon",
    "/service-areas",
    "/contact-us",
    "/find-us-on",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const locationRoutes = SERVICE_LOCATIONS.map((l) => ({
    url: `${baseUrl}/service-areas/${l.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes, ...locationRoutes];
}

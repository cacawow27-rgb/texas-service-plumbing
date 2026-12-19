"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

export function trackCallClick(source: string) {
  trackEvent("click_to_call", {
    event_category: "conversion",
    event_label: source,
    phone_number: "(214) 524-9869",
  });
}

export function trackEstimateSubmit(service: string, city: string) {
  trackEvent("generate_lead", {
    event_category: "conversion",
    service_required: service || "General",
    city: city || "Farmers Branch",
  });
}

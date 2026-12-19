"use client";

import { useSearchParams } from "next/navigation";
import { EstimateForm } from "./EstimateForm";

export function ContactFormWrapper() {
  const searchParams = useSearchParams();
  const service = searchParams.get("service") ?? "";
  const city = searchParams.get("city") ?? "";

  return <EstimateForm defaultService={service} defaultCity={city} />;
}

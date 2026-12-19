"use client";

import { Printer } from "lucide-react";

export function PrintCouponsButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white font-bold px-5 py-2.5 text-sm transition-colors cursor-pointer"
    >
      <Printer className="h-4 w-4 text-accent" />
      <span>Print Coupons</span>
    </button>
  );
}

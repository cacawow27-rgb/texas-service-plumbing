export interface CouponItem {
  id: string;
  headline: string;
  subheadline: string;
  conditions: string[];
  code: string;
}

export const COUPONS: CouponItem[] = [
  {
    id: "free-estimate",
    headline: "FREE ESTIMATE",
    subheadline: "Residential & Small Business Plumbing",
    conditions: ["Must present coupon."],
    code: "TSP-FREE-EST",
  },
  {
    id: "save-45",
    headline: "SAVE $45",
    subheadline: "ON ANY PLUMBING REPAIR",
    conditions: [
      "*minimum $250",
      "Must present coupon. One time use only. Not combinable.",
      "*Does not apply to hydro jetting and video inspections.",
    ],
    code: "TSP-SAVE45",
  },
  {
    id: "new-customer-50",
    headline: "$50 OFF",
    subheadline: "NEW CUSTOMER SPECIAL",
    conditions: [
      "*Any service over $250*",
      "Must present coupon. One time use only. Not combinable.",
    ],
    code: "TSP-NEW50",
  },
];

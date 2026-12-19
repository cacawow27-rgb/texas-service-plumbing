import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <section className="py-12 sm:py-16 bg-surface min-h-[75vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-secondary">
            Website Content Management
          </span>
          <h1 className="text-3xl font-extrabold text-navy mt-1">
            Texas Service Plumbing — Admin Panel
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Upload new gallery photos, publish YouTube plumbing videos, manage coupons, and review
            customer estimate requests.
          </p>
        </div>

        <AdminDashboardClient />
      </div>
    </section>
  );
}

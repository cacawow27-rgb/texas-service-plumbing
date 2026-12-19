"use client";

import { useState, type FormEvent } from "react";
import {
  Lock,
  ImagePlus,
  Video,
  Scissors,
  Inbox,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  LogOut,
} from "lucide-react";
import { GALLERY_CATEGORIES, type GalleryItem } from "@/data/gallery";
import type { VideoItem } from "@/data/videos";
import type { CouponItem } from "@/data/coupons";
import type { StoredSubmission } from "@/lib/cms";

type Tab = "photos" | "videos" | "coupons" | "leads";

export function AdminDashboardClient() {
  const [passcode, setPasscode] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("photos");

  const [photos, setPhotos] = useState<GalleryItem[]>([]);
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [coupons, setCoupons] = useState<CouponItem[]>([]);
  const [submissions, setSubmissions] = useState<StoredSubmission[]>([]);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Photo form
  const [photoCat, setPhotoCat] = useState(GALLERY_CATEGORIES[0].slug);
  const [photoTitle, setPhotoTitle] = useState("");
  const [photoDesc, setPhotoDesc] = useState("");
  const [photoBA, setPhotoBA] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  // Video form
  const [videoUrl, setVideoUrl] = useState("");
  const [videoTitle, setVideoTitle] = useState("");
  const [videoCat, setVideoCat] = useState("General Plumbing");
  const [videoDesc, setVideoDesc] = useState("");

  // Coupon form
  const [couponHeadline, setCouponHeadline] = useState("");
  const [couponSub, setCouponSub] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [couponConds, setCouponConds] = useState("Must present coupon.");

  const fetchDashboardData = async (code: string) => {
    setLoading(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin", {
        headers: { "x-admin-passcode": code },
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Authentication failed.");
      }
      setPhotos(data.overrides.photos || []);
      setVideos(data.overrides.videos || []);
      setCoupons(data.overrides.coupons || []);
      setSubmissions(data.submissions || []);
      setAuthenticated(true);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    fetchDashboardData(passcode);
  };

  const handleAddPhoto = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (!photoFile || !photoTitle.trim()) {
      setFeedback({ type: "err", text: "Please choose an image file and enter a title." });
      return;
    }
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("action", "add-photo");
      fd.append("categorySlug", photoCat);
      fd.append("title", photoTitle.trim());
      fd.append("description", photoDesc.trim());
      fd.append("isBeforeAfter", String(photoBA));
      fd.append("file", photoFile);

      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "x-admin-passcode": passcode },
        body: fd,
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed to upload photo.");

      setPhotoTitle("");
      setPhotoDesc("");
      setPhotoBA(false);
      setPhotoFile(null);
      setFeedback({ type: "ok", text: "Photo uploaded and published to /photo-gallery." });
      await fetchDashboardData(passcode);
    } catch (err) {
      setFeedback({ type: "err", text: err instanceof Error ? err.message : "Upload failed." });
    } finally {
      setLoading(false);
    }
  };

  const handleAddVideo = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-passcode": passcode,
        },
        body: JSON.stringify({
          action: "add-video",
          youtubeUrl: videoUrl,
          title: videoTitle,
          category: videoCat,
          description: videoDesc,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed to add video.");

      setVideoUrl("");
      setVideoTitle("");
      setVideoDesc("");
      setFeedback({ type: "ok", text: "Video added and published to /videos-plumbing." });
      await fetchDashboardData(passcode);
    } catch (err) {
      setFeedback({ type: "err", text: err instanceof Error ? err.message : "Failed to add video." });
    } finally {
      setLoading(false);
    }
  };

  const handleAddCoupon = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-passcode": passcode,
        },
        body: JSON.stringify({
          action: "add-coupon",
          headline: couponHeadline,
          subheadline: couponSub,
          code: couponCode,
          conditions: couponConds,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed to add coupon.");

      setCouponHeadline("");
      setCouponSub("");
      setCouponCode("");
      setFeedback({ type: "ok", text: "Coupon added and published to /coupon." });
      await fetchDashboardData(passcode);
    } catch (err) {
      setFeedback({ type: "err", text: err instanceof Error ? err.message : "Failed to add coupon." });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (type: "photo" | "video" | "coupon", id: string) => {
    setFeedback(null);
    const res = await fetch(`/api/admin?type=${type}&id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { "x-admin-passcode": passcode },
    });
    if (res.ok) {
      setFeedback({ type: "ok", text: "Item removed." });
      await fetchDashboardData(passcode);
    }
  };

  if (!authenticated) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-xl bg-navy text-accent">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-navy">Admin Sign In</h2>
            <p className="text-xs text-slate-500">Enter your ADMIN_PASSCODE to manage content</p>
          </div>
        </div>

        {authError && (
          <div className="mb-4 rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-800 flex items-start gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{authError}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="passcode" className="block text-sm font-semibold text-navy mb-1.5">
              Admin Passcode
            </label>
            <input
              id="passcode"
              type="password"
              required
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter passcode"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-navy hover:bg-navy-light text-white font-bold py-3 text-sm transition-colors cursor-pointer"
          >
            {loading ? "Verifying..." : "Open Admin Dashboard"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-2xl border border-slate-200 p-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "photos", label: `Photos (+${photos.length})`, icon: ImagePlus },
            { id: "videos", label: `Videos (+${videos.length})`, icon: Video },
            { id: "coupons", label: `Coupons (+${coupons.length})`, icon: Scissors },
            { id: "leads", label: `Estimate Leads (${submissions.length})`, icon: Inbox },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setActiveTab(t.id as Tab);
                setFeedback(null);
              }}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
                activeTab === t.id
                  ? "bg-navy text-white"
                  : "bg-surface text-ink hover:bg-slate-200"
              }`}
            >
              <t.icon className="h-4 w-4" />
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setAuthenticated(false);
            setPasscode("");
          }}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-red-600 cursor-pointer"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {feedback && (
        <div
          className={`rounded-xl p-4 text-sm flex items-center gap-2.5 border ${
            feedback.type === "ok"
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : "bg-red-50 border-red-200 text-red-900"
          }`}
        >
          {feedback.type === "ok" ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="h-5 w-5 text-red-600 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* PHOTOS TAB */}
      {activeTab === "photos" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddPhoto}
            className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4"
          >
            <h3 className="text-lg font-extrabold text-navy">Upload New Gallery Photo</h3>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">Category</label>
              <select
                value={photoCat}
                onChange={(e) => setPhotoCat(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                {GALLERY_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">Photo Title *</label>
              <input
                type="text"
                required
                value={photoTitle}
                onChange={(e) => setPhotoTitle(e.target.value)}
                placeholder="e.g. Copper Pipe Repair in Farmers Branch"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">Description</label>
              <textarea
                rows={2}
                value={photoDesc}
                onChange={(e) => setPhotoDesc(e.target.value)}
                placeholder="Short description of the work"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <label className="flex items-center gap-2 text-xs font-semibold text-ink cursor-pointer">
              <input
                type="checkbox"
                checked={photoBA}
                onChange={(e) => setPhotoBA(e.target.checked)}
              />
              <span>Mark as Before &amp; After</span>
            </label>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">Image File (JPG/PNG) *</label>
              <input
                type="file"
                accept="image/*"
                required
                onChange={(e) => setPhotoFile(e.target.files?.[0] ?? null)}
                className="w-full text-xs"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-accent hover:bg-accent-hover text-navy font-bold py-2.5 text-sm cursor-pointer inline-flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>Upload &amp; Publish Photo</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="text-lg font-extrabold text-navy mb-4">
              Custom Uploaded Photos ({photos.length})
            </h3>
            {photos.length === 0 ? (
              <p className="text-sm text-slate-500">
                No custom photos uploaded yet. Use the form to add photos to the live gallery.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {photos.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl border border-slate-200 overflow-hidden flex flex-col"
                  >
                    <img src={p.src} alt={p.alt} className="h-36 w-full object-cover" />
                    <div className="p-3 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-secondary">{p.categoryName}</p>
                        <p className="text-sm font-bold text-navy truncate">{p.title}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDelete("photo", p.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                        aria-label="Delete photo"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* VIDEOS TAB */}
      {activeTab === "videos" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddVideo}
            className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4"
          >
            <h3 className="text-lg font-extrabold text-navy">Add YouTube Video</h3>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">
                YouTube URL or Video ID *
              </label>
              <input
                type="text"
                required
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">Video Title *</label>
              <input
                type="text"
                required
                value={videoTitle}
                onChange={(e) => setVideoTitle(e.target.value)}
                placeholder="e.g. Hydro Jetting Drain Cleaning"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">Category</label>
              <input
                type="text"
                value={videoCat}
                onChange={(e) => setVideoCat(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">Description</label>
              <textarea
                rows={2}
                value={videoDesc}
                onChange={(e) => setVideoDesc(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-accent hover:bg-accent-hover text-navy font-bold py-2.5 text-sm cursor-pointer"
            >
              Add &amp; Publish Video
            </button>
          </form>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="text-lg font-extrabold text-navy mb-4">
              Custom Added Videos ({videos.length})
            </h3>
            {videos.length === 0 ? (
              <p className="text-sm text-slate-500">No custom videos added yet.</p>
            ) : (
              <div className="space-y-3">
                {videos.map((v) => (
                  <div
                    key={v.id}
                    className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={v.thumbnail}
                        alt={v.title}
                        className="h-14 w-24 object-cover rounded-lg shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-secondary">{v.category}</p>
                        <p className="text-sm font-bold text-navy truncate">{v.title}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete("video", v.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                      aria-label="Delete video"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* COUPONS TAB */}
      {activeTab === "coupons" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddCoupon}
            className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4"
          >
            <h3 className="text-lg font-extrabold text-navy">Add New Coupon</h3>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">Headline *</label>
              <input
                type="text"
                required
                value={couponHeadline}
                onChange={(e) => setCouponHeadline(e.target.value)}
                placeholder="e.g. $25 OFF"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">Subheadline *</label>
              <input
                type="text"
                required
                value={couponSub}
                onChange={(e) => setCouponSub(e.target.value)}
                placeholder="e.g. WATER HEATER SERVICE"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">Promo Code</label>
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="e.g. TSP-WH25"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">
                Conditions (one per line)
              </label>
              <textarea
                rows={3}
                value={couponConds}
                onChange={(e) => setCouponConds(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-accent hover:bg-accent-hover text-navy font-bold py-2.5 text-sm cursor-pointer"
            >
              Add &amp; Publish Coupon
            </button>
          </form>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="text-lg font-extrabold text-navy mb-4">
              Custom Added Coupons ({coupons.length})
            </h3>
            {coupons.length === 0 ? (
              <p className="text-sm text-slate-500">No custom coupons added yet.</p>
            ) : (
              <div className="space-y-3">
                {coupons.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-4"
                  >
                    <div>
                      <p className="text-base font-extrabold text-red-600">{c.headline}</p>
                      <p className="text-sm font-bold text-navy">{c.subheadline}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete("coupon", c.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                      aria-label="Delete coupon"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ESTIMATE LEADS TAB */}
      {activeTab === "leads" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h3 className="text-lg font-extrabold text-navy mb-4">
            Customer Estimate Requests ({submissions.length})
          </h3>
          {submissions.length === 0 ? (
            <p className="text-sm text-slate-500">No estimate requests submitted yet.</p>
          ) : (
            <div className="space-y-4">
              {submissions.map((s) => (
                <div
                  key={s.id}
                  className="rounded-xl border border-slate-200 bg-surface p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-extrabold text-navy">
                      {s.fullName} · {s.phone} · {s.email}
                    </p>
                    <span className="text-xs text-slate-500">
                      {new Date(s.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-secondary">
                    Service: {s.serviceRequired} · City: {s.city}
                  </p>
                  <p className="text-sm text-ink">{s.message}</p>
                  {s.attachmentNames?.length > 0 && (
                    <p className="text-xs text-slate-500">
                      Attachments: {s.attachmentNames.join(", ")}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

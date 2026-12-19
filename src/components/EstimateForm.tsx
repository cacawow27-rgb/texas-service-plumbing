"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import { CheckCircle2, AlertCircle, Upload, X, Loader2, Send } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SERVICE_LOCATIONS } from "@/data/locations";
import { trackEstimateSubmit } from "@/lib/analytics";

interface Props {
  defaultService?: string;
  defaultCity?: string;
}

export function EstimateForm({ defaultService = "", defaultCity = "" }: Props) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceRequired, setServiceRequired] = useState(defaultService);
  const [city, setCity] = useState(defaultCity);
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    const valid = selected.filter(
      (f) => f.type.startsWith("image/") && f.size <= 5 * 1024 * 1024
    );
    if (valid.length < selected.length) {
      setErrorMsg("Only image files up to 5 MB each are supported.");
    } else {
      setErrorMsg(null);
    }
    setFiles((prev) => [...prev, ...valid].slice(0, 4));
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!fullName.trim() || !phone.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please fill out all required fields.");
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("fullName", fullName.trim());
      formData.append("phone", phone.trim());
      formData.append("email", email.trim());
      formData.append("serviceRequired", serviceRequired);
      formData.append("city", city);
      formData.append("message", message.trim());
      files.forEach((f) => formData.append("attachments", f));

      const res = await fetch("/api/estimate", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(
          data.error ||
            "Unable to submit your request right now. Please call (214) 524-9869."
        );
      }

      trackEstimateSubmit(serviceRequired, city);
      setSuccessMsg(
        data.message ||
          "Thank you! Your estimate request has been received. We will contact you shortly."
      );
      setFullName("");
      setPhone("");
      setEmail("");
      setServiceRequired(defaultService);
      setCity(defaultCity);
      setMessage("");
      setFiles([]);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please call (214) 524-9869."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5"
      noValidate
    >
      <div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-navy">
          Request a Free Estimate
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          Describe your plumbing issue and our Farmers Branch team will follow up promptly.
        </p>
      </div>

      {successMsg && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-900 text-sm"
        >
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Request Submitted</p>
            <p>{successMsg}</p>
          </div>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl bg-red-50 border border-red-200 p-4 text-red-900 text-sm"
        >
          <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Submission Error</p>
            <p>{errorMsg}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-navy mb-1.5">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-navy mb-1.5">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(214) 555-0123"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-navy mb-1.5">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary"
          />
        </div>

        <div>
          <label htmlFor="city" className="block text-sm font-semibold text-navy mb-1.5">
            City
          </label>
          <select
            id="city"
            name="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-ink bg-white focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary"
          >
            <option value="">Select your city</option>
            {SERVICE_LOCATIONS.map((loc) => (
              <option key={loc.slug} value={loc.name}>
                {loc.name}, TX
              </option>
            ))}
            <option value="Other North Texas">Other North Texas Area</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="serviceRequired" className="block text-sm font-semibold text-navy mb-1.5">
          Service Required
        </label>
        <select
          id="serviceRequired"
          name="serviceRequired"
          value={serviceRequired}
          onChange={(e) => setServiceRequired(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-ink bg-white focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary"
        >
          <option value="">Select a plumbing service</option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-navy mb-1.5">
          Describe Your Plumbing Issue <span className="text-red-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what's happening (e.g. leaking pipe under kitchen sink, slow drain, water heater not heating)..."
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary"
        />
      </div>

      {/* Optional Image Attachments */}
      <div>
        <label className="block text-sm font-semibold text-navy mb-1.5">
          Optional Photos (up to 4 images, max 5 MB each)
        </label>
        <label className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 hover:border-secondary bg-surface/60 px-4 py-4 cursor-pointer transition-colors">
          <Upload className="h-4 w-4 text-secondary" />
          <span className="text-sm font-medium text-slate-700">
            Attach photos of the plumbing issue
          </span>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
        {files.length > 0 && (
          <ul className="mt-2 space-y-1.5">
            {files.map((file, idx) => (
              <li
                key={`${file.name}-${idx}`}
                className="flex items-center justify-between text-xs bg-surface rounded-lg px-3 py-2 text-ink"
              >
                <span className="truncate pr-2">
                  {file.name} ({(file.size / 1024).toFixed(0)} KB)
                </span>
                <button
                  type="button"
                  onClick={() => removeFile(idx)}
                  aria-label={`Remove ${file.name}`}
                  className="text-slate-500 hover:text-red-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-accent hover:bg-accent-hover disabled:opacity-60 text-navy font-bold text-base py-3.5 px-6 shadow-sm transition-colors cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Sending Request...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Submit Estimate Request</span>
          </>
        )}
      </button>
    </form>
  );
}

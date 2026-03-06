"use client";

import { FormEvent, useEffect } from "react";

const SECTOR_OPTIONS = [
  { value: "", label: "Select sector" },
  { value: "education", label: "Education" },
  { value: "nhs-healthcare", label: "NHS & Healthcare" },
  { value: "public-sector", label: "Public Sector" },
  { value: "financial-services", label: "Financial Services" },
  { value: "other", label: "Other" },
];

export interface PackRequestFormData {
  name: string;
  organisation: string;
  email: string;
  sector: string;
  tenderReference?: string;
}

export interface PackRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Pack name shown in modal title (e.g. "Compliance Pack") */
  packName: string;
  /** Optional description */
  description?: string;
  /** Callback when form is submitted */
  onSubmit?: (data: PackRequestFormData) => void;
}

const INPUT_CLASS =
  "mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white";
const LABEL_CLASS = "block text-sm font-medium text-slate-700 dark:text-slate-300";

export function PackRequestModal({
  isOpen,
  onClose,
  packName,
  description,
  onSubmit,
}: PackRequestModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement)?.value?.trim() ?? "";
    const organisation = (form.elements.namedItem("organisation") as HTMLInputElement)?.value?.trim() ?? "";
    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value?.trim() ?? "";
    const sector = (form.elements.namedItem("sector") as HTMLSelectElement)?.value ?? "";
    const tenderReference = (form.elements.namedItem("tenderReference") as HTMLInputElement)?.value?.trim() ?? "";
    onSubmit?.({
      name,
      organisation,
      email,
      sector,
      tenderReference: tenderReference || undefined,
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pack-request-title"
    >
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Enter" && onClose()}
        aria-hidden
      />
      <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 id="pack-request-title" className="text-xl font-bold text-slate-900 dark:text-white">
              Request {packName}
            </h2>
            {description && (
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-300"
            aria-label="Close"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="pack-name" className={LABEL_CLASS}>
              Name
            </label>
            <input
              id="pack-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              className={INPUT_CLASS}
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="pack-organisation" className={LABEL_CLASS}>
              Organisation
            </label>
            <input
              id="pack-organisation"
              name="organisation"
              type="text"
              required
              autoComplete="organization"
              className={INPUT_CLASS}
              placeholder="Organisation name"
            />
          </div>
          <div>
            <label htmlFor="pack-email" className={LABEL_CLASS}>
              Email
            </label>
            <input
              id="pack-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className={INPUT_CLASS}
              placeholder="you@organisation.com"
            />
          </div>
          <div>
            <label htmlFor="pack-sector" className={LABEL_CLASS}>
              Sector
            </label>
            <select
              id="pack-sector"
              name="sector"
              required
              className={INPUT_CLASS}
            >
              {SECTOR_OPTIONS.map((opt) => (
                <option key={opt.value || "empty"} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="pack-tender-ref" className={LABEL_CLASS}>
              Tender Reference (optional)
            </label>
            <input
              id="pack-tender-ref"
              name="tenderReference"
              type="text"
              autoComplete="off"
              className={INPUT_CLASS}
              placeholder="e.g. TND-2024-001"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
            >
              Request Pack
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

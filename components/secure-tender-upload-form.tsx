"use client";

import { FormEvent, useState } from "react";

const SECTOR_OPTIONS = [
  { value: "", label: "Select sector" },
  { value: "education", label: "Education" },
  { value: "nhs-healthcare", label: "NHS & Healthcare" },
  { value: "public-sector", label: "Public Sector" },
  { value: "financial-services", label: "Financial Services" },
  { value: "other", label: "Other" },
];

const LOCATION_OPTIONS = [
  { value: "", label: "Select locations" },
  { value: "uk", label: "UK" },
  { value: "germany", label: "Germany" },
  { value: "western-europe", label: "Western Europe" },
] as const;

export interface SecureTenderFormData {
  organisationName: string;
  sector: string;
  tenderReference: string;
  submissionDeadline: string;
  locations: string;
  scopeSummary: string;
  files: File[];
  consent: boolean;
}

export interface SecureTenderUploadFormProps {
  /** Callback when form is submitted; implement API call or server action here */
  onSubmit?: (data: SecureTenderFormData) => void | Promise<void>;
  /** Max file size in bytes (default 10MB) */
  maxFileSize?: number;
  /** Accepted file types */
  accept?: string;
  submitLabel?: string;
  /** Optional helper message shown under the submit button */
  confirmationMessage?: string;
  className?: string;
}

const DEFAULT_MAX_SIZE = 10 * 1024 * 1024; // 10MB
const INPUT_CLASS =
  "mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white";
const LABEL_CLASS = "block text-sm font-medium text-slate-700 dark:text-slate-300";

export function SecureTenderUploadForm({
  onSubmit,
  maxFileSize = DEFAULT_MAX_SIZE,
  accept = ".pdf,.doc,.docx,.xls,.xlsx",
  submitLabel = "Request Supplier Information",
  confirmationMessage,
  className = "",
}: SecureTenderUploadFormProps) {
  const [organisationName, setOrganisationName] = useState("");
  const [sector, setSector] = useState("");
  const [tenderReference, setTenderReference] = useState("");
  const [submissionDeadline, setSubmissionDeadline] = useState("");
  const [locations, setLocations] = useState("");
  const [scopeSummary, setScopeSummary] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === "dragenter" || e.type === "dragover");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    setError(null);
    const dropped = Array.from(e.dataTransfer.files);
    const valid = dropped.filter((f) => f.size <= maxFileSize);
    if (valid.length < dropped.length) {
      setError(`Some files exceed the maximum size of ${Math.round(maxFileSize / 1024 / 1024)}MB.`);
    }
    setFiles((prev) => [...prev, ...valid]);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const selected = e.target.files ? Array.from(e.target.files) : [];
    const valid = selected.filter((f) => f.size <= maxFileSize);
    if (valid.length < selected.length) {
      setError(`Some files exceed the maximum size of ${Math.round(maxFileSize / 1024 / 1024)}MB.`);
    }
    setFiles((prev) => [...prev, ...valid]);
    e.target.value = "";
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!organisationName.trim()) {
      setError("Organisation name is required.");
      return;
    }
    if (!sector) {
      setError("Please select a sector.");
      return;
    }
    if (!tenderReference.trim()) {
      setError("Tender reference is required.");
      return;
    }
    if (!submissionDeadline) {
      setError("Submission deadline is required.");
      return;
    }
    if (!locations.trim()) {
      setError("Locations are required.");
      return;
    }
    if (!scopeSummary.trim()) {
      setError("Scope summary is required.");
      return;
    }
    if (files.length === 0) {
      setError("Please add at least one file.");
      return;
    }
    if (!consent) {
      setError("You must agree to the terms to submit.");
      return;
    }

    setIsSubmitting(true);
    try {
      const data: SecureTenderFormData = {
        organisationName: organisationName.trim(),
        sector,
        tenderReference: tenderReference.trim(),
        submissionDeadline,
        locations: locations.trim(),
        scopeSummary: scopeSummary.trim(),
        files,
        consent,
      };
      await onSubmit?.(data);
      // Optional: reset form after success
      // setOrganisationName(""); setSector(""); ...
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`space-y-6 ${className}`.trim()}
      noValidate
    >
      <div>
        <label htmlFor="tender-org-name" className={LABEL_CLASS}>
          Organisation Name <span className="text-red-600 dark:text-red-400">*</span>
        </label>
        <input
          id="tender-org-name"
          name="organisationName"
          type="text"
          required
          value={organisationName}
          onChange={(e) => setOrganisationName(e.target.value)}
          className={INPUT_CLASS}
          placeholder="Your organisation name"
          autoComplete="organization"
        />
      </div>

      <div>
        <label htmlFor="tender-sector" className={LABEL_CLASS}>
          Sector <span className="text-red-600 dark:text-red-400">*</span>
        </label>
        <select
          id="tender-sector"
          name="sector"
          required
          value={sector}
          onChange={(e) => setSector(e.target.value)}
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
        <label htmlFor="tender-reference" className={LABEL_CLASS}>
          Tender Reference / Portal <span className="text-red-600 dark:text-red-400">*</span>
        </label>
        <input
          id="tender-reference"
          name="tenderReference"
          type="text"
          required
          value={tenderReference}
          onChange={(e) => setTenderReference(e.target.value)}
          className={INPUT_CLASS}
          placeholder="e.g. TND-2024-001 / portal reference"
        />
      </div>

      <div>
        <label htmlFor="tender-deadline" className={LABEL_CLASS}>
          Submission Deadline <span className="text-red-600 dark:text-red-400">*</span>
        </label>
        <input
          id="tender-deadline"
          name="submissionDeadline"
          type="date"
          required
          value={submissionDeadline}
          onChange={(e) => setSubmissionDeadline(e.target.value)}
          className={INPUT_CLASS}
        />
      </div>

      <div>
        <label htmlFor="tender-locations" className={LABEL_CLASS}>
          Locations (UK / Germany / Western Europe){" "}
          <span className="text-red-600 dark:text-red-400">*</span>
        </label>
        <select
          id="tender-locations"
          name="locations"
          required
          value={locations}
          onChange={(e) => setLocations(e.target.value)}
          className={INPUT_CLASS}
        >
          {LOCATION_OPTIONS.map((opt) => (
            <option key={opt.value || "empty"} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="tender-scope" className={LABEL_CLASS}>
          Scope Summary <span className="text-red-600 dark:text-red-400">*</span>
        </label>
        <textarea
          id="tender-scope"
          name="scopeSummary"
          required
          rows={4}
          value={scopeSummary}
          onChange={(e) => setScopeSummary(e.target.value)}
          className={INPUT_CLASS}
          placeholder="Brief summary of the tender scope and requirements..."
        />
      </div>

      <div>
        <label className={LABEL_CLASS}>
          File Upload <span className="text-red-600 dark:text-red-400">*</span>
        </label>
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`mt-2 flex flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-10 transition-colors ${
            dragActive
              ? "border-slate-400 bg-slate-50 dark:border-slate-600 dark:bg-slate-800/50"
              : "border-slate-300 dark:border-slate-700"
          }`}
        >
          <input
            id="tender-files"
            name="files"
            type="file"
            multiple
            accept={accept}
            onChange={handleFileChange}
            className="sr-only"
            aria-describedby="file-hint"
          />
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Drag and drop files here, or{" "}
            <label
              htmlFor="tender-files"
              className="cursor-pointer font-medium text-slate-900 underline dark:text-white"
            >
              browse
            </label>
          </p>
          <p id="file-hint" className="mt-1 text-xs text-slate-500 dark:text-slate-500">
            {accept.replace(/\./g, "").toUpperCase()} up to {Math.round(maxFileSize / 1024 / 1024)}MB each
          </p>
        </div>
        {files.length > 0 && (
          <ul className="mt-3 space-y-2">
            {files.map((file, index) => (
              <li
                key={`${file.name}-${index}`}
                className="flex items-center justify-between rounded-md bg-slate-50 px-3 py-2 text-sm dark:bg-slate-800/50"
              >
                <span className="truncate text-slate-700 dark:text-slate-300">{file.name}</span>
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  className="ml-2 shrink-0 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                  aria-label={`Remove ${file.name}`}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex gap-3">
        <input
          id="tender-consent"
          name="consent"
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:checked:bg-slate-700"
          aria-describedby="consent-desc"
        />
        <label htmlFor="tender-consent" className="text-sm text-slate-700 dark:text-slate-300">
          <span id="consent-desc">
            I consent to submitting tender documentation for review.{" "}
            <span className="text-red-600 dark:text-red-400">*</span>
          </span>
        </label>
      </div>

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:opacity-50 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 dark:focus-visible:outline-white sm:w-auto sm:px-6"
      >
        {isSubmitting ? "Submitting…" : submitLabel}
      </button>
      {confirmationMessage && (
        <p className="text-sm leading-[1.7] text-[#6b7280] dark:text-slate-400">
          {confirmationMessage}
        </p>
      )}
    </form>
  );
}

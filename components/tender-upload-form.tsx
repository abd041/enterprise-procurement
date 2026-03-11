"use client";

import { FormEvent, useState } from "react";

export interface TenderUploadFormProps {
  /** Callback when form is submitted (e.g. uploads complete) */
  onSubmit?: (data: { files: File[]; reference?: string; notes?: string }) => void;
  /** Max file size in bytes (default 10MB) */
  maxFileSize?: number;
  /** Accepted file types (e.g. ".pdf,.doc,.docx") */
  accept?: string;
  /** Optional submit button label */
  submitLabel?: string;
  /** Show reference number field */
  showReference?: boolean;
  /** Show notes field */
  showNotes?: boolean;
  className?: string;
}

const DEFAULT_MAX_SIZE = 10 * 1024 * 1024; // 10MB

export function TenderUploadForm({
  onSubmit,
  maxFileSize = DEFAULT_MAX_SIZE,
  accept = ".pdf,.doc,.docx,.xls,.xlsx",
  submitLabel = "Request Supplier Information",
  showReference = true,
  showNotes = true,
  className = "",
}: TenderUploadFormProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [reference, setReference] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === "dragenter" || e.type === "dragover");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const dropped = Array.from(e.dataTransfer.files);
    const valid = dropped.filter((f) => f.size <= maxFileSize);
    if (valid.length < dropped.length) {
      setError(`Some files exceed the maximum size of ${Math.round(maxFileSize / 1024 / 1024)}MB.`);
    }
    setFiles((prev) => [...prev, ...valid]);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const selected = e.target.files ? Array.from(e.target.files) : [];
    const valid = selected.filter((f) => f.size <= maxFileSize);
    if (valid.length < selected.length) {
      setError(`Some files exceed the maximum size of ${Math.round(maxFileSize / 1024 / 1024)}MB.`);
    }
    setFiles((prev) => [...prev, ...valid]);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (files.length === 0) {
      setError("Please add at least one file.");
      return;
    }
    onSubmit?.({ files, reference: reference || undefined, notes: notes || undefined });
  };

  return (
    <form onSubmit={handleSubmit} className={`space-y-6 ${className}`.trim()}>
      <div>
        <label htmlFor="tender-files" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          Upload documents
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
            type="file"
            multiple
            accept={accept}
            onChange={handleChange}
            className="sr-only"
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
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">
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
                  <span aria-hidden>×</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {showReference && (
        <div>
          <label htmlFor="tender-reference" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Reference number (optional)
          </label>
          <input
            id="tender-reference"
            type="text"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            placeholder="e.g. TND-2024-001"
          />
        </div>
      )}

      {showNotes && (
        <div>
          <label htmlFor="tender-notes" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Notes (optional)
          </label>
          <textarea
            id="tender-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            placeholder="Any additional information..."
          />
        </div>
      )}

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="w-full rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 sm:w-auto sm:px-6"
      >
        {submitLabel}
      </button>
    </form>
  );
}

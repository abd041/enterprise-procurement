"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { CardGrid } from "@/components";

const SECTOR_OPTIONS = [
  { value: "", label: "Select sector" },
  { value: "education", label: "Education" },
  { value: "nhs-healthcare", label: "NHS & Healthcare" },
  { value: "public-sector", label: "Public Sector" },
  { value: "financial-services", label: "Financial Services" },
  { value: "other", label: "Other" },
] as const;

interface ResourceItem {
  id: string;
  title: string;
  description: string;
  downloadHref: string;
  iconPath: string;
}

const RESOURCES: ResourceItem[] = [
  {
    id: "tender-evaluation-checklist",
    title: "Tender Evaluation Checklist",
    description: "A procurement checklist for scoring criteria, governance, risks and deliverables.",
    downloadHref: "/downloads/tender-evaluation-checklist.txt",
    iconPath:
      "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
  {
    id: "infrastructure-bom-planning-guide",
    title: "Infrastructure BOM Planning Guide",
    description: "BOM structure guidance for infrastructure tenders with governance and substitutions control.",
    downloadHref: "/downloads/infrastructure-bom-planning-guide.txt",
    iconPath:
      "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
  },
  {
    id: "it-deployment-governance-template",
    title: "IT Deployment Governance Template",
    description: "A template covering roles, RAID logs, change control and acceptance sign-off for rollouts.",
    downloadHref: "/downloads/it-deployment-governance-template.txt",
    iconPath:
      "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3",
  },
  {
    id: "tender-risk-matrix-template",
    title: "Tender Risk Matrix Template",
    description: "Risk matrix structure for tender delivery planning with owners, mitigations and reporting cadence.",
    downloadHref: "/downloads/tender-risk-matrix-template.txt",
    iconPath:
      "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    id: "multi-site-rollout-planning-guide",
    title: "Multi-Site Rollout Planning Guide",
    description: "Rollout sequencing, exception handling, site readiness and reporting evidence for procurement.",
    downloadHref: "/downloads/multi-site-rollout-planning-guide.txt",
    iconPath:
      "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
  {
    id: "sla-options-evaluation-guide",
    title: "SLA Options Evaluation Guide",
    description: "A guide to evaluating SLA options, escalation paths, reporting, and operational governance.",
    downloadHref: "/downloads/sla-options-evaluation-guide.txt",
    iconPath:
      "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
];

const INPUT_CLASS =
  "mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white";
const LABEL_CLASS = "block text-sm font-medium text-slate-700 dark:text-slate-300";

function IconSvg({ path }: { path: string }) {
  return (
    <svg className="h-[22px] w-[22px] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
  );
}

function ResourceDownloadModal({
  isOpen,
  onClose,
  resource,
}: {
  isOpen: boolean;
  onClose: () => void;
  resource: ResourceItem | null;
}) {
  const [submitted, setSubmitted] = useState(false);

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

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
  }, [isOpen]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (!isOpen || !resource) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="resource-download-title">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 id="resource-download-title" className="text-xl font-bold text-slate-900 dark:text-white">
              Access: {resource.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Provide a few details and we’ll unlock the download.
            </p>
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

        {submitted ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-900/40 dark:bg-emerald-900/20 dark:text-emerald-100">
              Download unlocked.
            </div>
            <a
              href={resource.downloadHref}
              download
              className="inline-flex w-full justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 dark:focus-visible:outline-white"
            >
              Download resource
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex w-full justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="resource-name" className={LABEL_CLASS}>
                Name
              </label>
              <input id="resource-name" name="name" type="text" required autoComplete="name" className={INPUT_CLASS} />
            </div>
            <div>
              <label htmlFor="resource-organisation" className={LABEL_CLASS}>
                Organisation
              </label>
              <input
                id="resource-organisation"
                name="organisation"
                type="text"
                required
                autoComplete="organization"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="resource-email" className={LABEL_CLASS}>
                Email
              </label>
              <input id="resource-email" name="email" type="email" required autoComplete="email" className={INPUT_CLASS} />
            </div>
            <div>
              <label htmlFor="resource-sector" className={LABEL_CLASS}>
                Sector
              </label>
              <select id="resource-sector" name="sector" required className={INPUT_CLASS} defaultValue="">
                {SECTOR_OPTIONS.map((opt) => (
                  <option key={opt.value || "empty"} value={opt.value} disabled={opt.value === ""}>
                    {opt.label}
                  </option>
                ))}
              </select>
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
                className="flex-1 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
              >
                Unlock download
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export function ResourceDownloads() {
  const [openId, setOpenId] = useState<string | null>(null);

  const openResource = useMemo(
    () => RESOURCES.find((r) => r.id === openId) ?? null,
    [openId]
  );

  return (
    <>
      <section className="py-[120px]" aria-labelledby="resources-title" id="downloads">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="resources-title" className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
              Tender Templates, Checklists and Guides
            </h2>
          </div>

          <CardGrid columns={3} gap="lg" className="mt-14 gap-8 sm:mt-16">
            {RESOURCES.map((resource) => (
              <div
                key={resource.id}
                className="group flex h-full flex-col rounded-[12px] border border-slate-200/80 bg-white p-[22px] transition-all duration-[0.25s] ease-out hover:-translate-y-1.5 hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 sm:p-7"
                style={{ boxShadow: "0 12px 32px rgba(0,0,0,0.08)" }}
              >
                <span className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#f5f7fb] text-slate-600 transition-opacity duration-200 group-hover:opacity-[0.85] dark:bg-slate-700 dark:text-slate-300" aria-hidden>
                  <IconSvg path={resource.iconPath} />
                </span>
                <h3 className="text-[22px] font-semibold tracking-tight text-slate-900 dark:text-white">
                  {resource.title}
                </h3>
                <p className="mt-2 flex-1 text-base leading-[1.7] text-[#6b7280] dark:text-slate-400">
                  {resource.description}
                </p>
                <button
                  type="button"
                  onClick={() => setOpenId(resource.id)}
                  className="mt-6 inline-flex w-full justify-center rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 dark:focus-visible:outline-white"
                >
                  Download (gated)
                </button>
              </div>
            ))}
          </CardGrid>
        </div>
      </section>

      <ResourceDownloadModal isOpen={!!openId} onClose={() => setOpenId(null)} resource={openResource} />
    </>
  );
}


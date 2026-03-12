"use client";

import { useState } from "react";
import { PackRequestModal } from "./pack-request-modal";
import type { PackRequestFormData } from "./pack-request-modal";

const PACKS = [
  {
    id: "compliance",
    label: "Compliance Pack",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    id: "governance",
    label: "Governance Pack",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" />
      </svg>
    ),
  },
  {
    id: "sla",
    label: "SLA Options Pack",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: "reporting",
    label: "Reporting Samples",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
] as const;

export interface ProcurementPacksPanelProps {
  title?: string;
  description?: string;
  /** Callback when a pack request form is submitted */
  onPackRequest?: (packId: string, data: PackRequestFormData) => void;
  className?: string;
  /** Refined card styling: 30px padding, 14px shadow, -6px hover, 44px icon container, #f5f7fb, 22px icon */
  variant?: "default" | "refined";
}

/**
 * Sitewide Procurement Packs panel. Each card opens a modal form to request the pack.
 */
export function ProcurementPacksPanel({
  title = "Supplier Information",
  description = "Request supplier information to support your tenders and procurement decisions.",
  onPackRequest,
  className = "",
  variant = "default",
}: ProcurementPacksPanelProps) {
  const [openPackId, setOpenPackId] = useState<string | null>(null);
  const isRefined = variant === "refined";

  const openPack = PACKS.find((p) => p.id === openPackId);

  const handleSubmit = (data: PackRequestFormData) => {
    if (openPackId) {
      onPackRequest?.(openPackId, data);
    }
    setOpenPackId(null);
  };

  return (
    <>
      <section
        className={`rounded-2xl border border-slate-200/80 bg-slate-50 py-[120px] dark:border-slate-800 dark:bg-slate-900/40 ${className}`.trim()}
        aria-labelledby="procurement-packs-title"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="procurement-packs-title"
              className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]"
            >
              {title}
            </h2>
            {description && (
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
                {description}
              </p>
            )}
          </div>
          <div className="mt-14 grid gap-8 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: "32px" }}>
            {PACKS.map((pack) => (
              <div
                key={pack.id}
                className={`flex flex-col overflow-hidden rounded-[12px] border border-slate-200/80 bg-white transition-all duration-[0.25s] ease-out dark:border-slate-700 dark:bg-slate-900/60 ${isRefined ? "hover:-translate-y-1.5" : "hover:-translate-y-1.5"}`}
                style={{ boxShadow: isRefined ? "0 14px 36px rgba(0,0,0,0.08)" : "0 8px 24px rgba(0,0,0,0.08)" }}
              >
                <div className={`flex flex-1 flex-col ${isRefined ? "p-[30px]" : "p-7"}`}>
                  <span
                    className={`mb-6 flex shrink-0 items-center justify-center rounded-2xl text-slate-600 dark:bg-slate-800 dark:text-slate-300 ${isRefined ? "h-11 w-11 rounded-[10px] bg-[#f5f7fb]" : "h-16 w-16 bg-slate-100"}`}
                    aria-hidden
                  >
                    {isRefined ? (
                      <span className="[&_svg]:h-[22px] [&_svg]:w-[22px]">
                        {pack.icon}
                      </span>
                    ) : (
                      pack.icon
                    )}
                  </span>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white sm:text-2xl">
                    {pack.label}
                  </h3>
                  <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                    Request supplier information related to this area and we’ll send it to your inbox.
                  </p>
                  <button
                    type="button"
                    onClick={() => setOpenPackId(pack.id)}
                    className="mt-6 w-full rounded-lg bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 dark:focus-visible:outline-white"
                  >
                    Request Supplier Information
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PackRequestModal
        isOpen={!!openPackId}
        onClose={() => setOpenPackId(null)}
        packName={openPack?.label ?? ""}
        description="Submit your details and we’ll send the pack to your inbox."
        onSubmit={handleSubmit}
      />
    </>
  );
}

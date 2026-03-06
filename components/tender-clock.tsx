import Link from "next/link";

export interface TenderClockProps {
  /** Optional URL for the CTA (default: /contact) */
  ctaHref?: string;
  ctaLabel?: string;
  className?: string;
}

const DEFAULT_MESSAGE =
  "Deadline approaching? Emergency tender support available.";

/**
 * Sitewide banner promoting emergency tender support.
 */
export function TenderClock({
  ctaHref = "/contact",
  ctaLabel = "Get support",
  className = "",
}: TenderClockProps) {
  return (
    <aside
      className={`flex flex-col items-center justify-between gap-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-4 dark:border-amber-900/50 dark:bg-amber-950/30 sm:flex-row sm:px-6 ${className}`.trim()}
      aria-label="Emergency tender support"
    >
      <div className="flex items-center gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-200 text-amber-900 dark:bg-amber-800 dark:text-amber-100"
          aria-hidden
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </span>
        <p className="text-sm font-medium text-amber-900 dark:text-amber-100 sm:text-base">
          {DEFAULT_MESSAGE}
        </p>
      </div>
      <Link
        href={ctaHref}
        className="shrink-0 rounded-lg bg-amber-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:bg-amber-700 dark:hover:bg-amber-600"
      >
        {ctaLabel}
      </Link>
    </aside>
  );
}

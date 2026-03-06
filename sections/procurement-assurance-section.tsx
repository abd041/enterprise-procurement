const ASSURANCE_CARDS = [
  { title: "Framework-ready packs on request" },
  { title: "Tender response governance model" },
  { title: "SLA options and escalation paths" },
  { title: "Reporting samples available" },
  { title: "UK + Germany delivery capability" },
];

export interface ProcurementAssuranceSectionProps {
  /** Optional section title */
  title?: string;
  /** Optional section subtitle */
  subtitle?: string;
  className?: string;
}

/**
 * Procurement Assurance section with 5 cards in a responsive grid.
 */
export function ProcurementAssuranceSection({
  title = "Procurement Assurance",
  subtitle,
  className = "",
}: ProcurementAssuranceSectionProps) {
  return (
    <section
      className={`py-[120px] ${className}`.trim()}
      aria-labelledby="procurement-assurance-title"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
          <h2
            id="procurement-assurance-title"
            className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 text-base text-slate-600 dark:text-slate-400 sm:text-lg lg:mt-5">
              {subtitle}
            </p>
          )}
        </div>
        <div className="mt-14 grid grid-cols-1 gap-8 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" style={{ gap: "32px" }}>
          {ASSURANCE_CARDS.map((card, index) => (
            <div
              key={index}
              className="flex flex-col rounded-[12px] border border-slate-200/80 bg-white p-7 transition-all duration-200 hover:-translate-y-1.5 dark:border-slate-800 dark:bg-slate-900/50"
              style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }}
            >
              <span
                className="mb-5 flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                aria-hidden
              >
                <svg
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </span>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white sm:text-2xl">
                {card.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

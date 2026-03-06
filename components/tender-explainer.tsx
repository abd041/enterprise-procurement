const STEPS = [
  {
    number: 1,
    label: "Upload tender pack",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
    ),
  },
  {
    number: 2,
    label: "Bid team review",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    number: 3,
    label: "Response plan in 4 hours",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
] as const;

export interface TenderExplainerProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

/**
 * 3-step tender support process: horizontal step cards with circular numbers, connecting line and icons.
 */
export function TenderExplainer({
  title = "How tender support works",
  subtitle,
  className = "",
}: TenderExplainerProps) {
  return (
    <section
      className={`py-[120px] ${className}`.trim()}
      aria-labelledby="tender-explainer-title"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="mx-auto max-w-2xl text-center">
            {title && (
              <h2
                id="tender-explainer-title"
                className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]"
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
                {subtitle}
              </p>
            )}
          </div>
        )}
        <div className="mt-14 sm:mt-16">
          <ol
            className="flex flex-col gap-12 sm:flex-row sm:items-flex-start sm:gap-10 lg:gap-16"
            aria-label="Tender support process steps"
          >
            {STEPS.map((step, index) => (
              <li
                key={step.number}
                className="relative flex flex-1 flex-col items-center"
                aria-label={`Step ${step.number}: ${step.label}`}
              >
                <div className="flex w-full items-center">
                  {index > 0 && (
                    <span
                      className="hidden h-0.5 flex-1 bg-slate-200 dark:bg-slate-700 sm:block"
                      aria-hidden
                    />
                  )}
                  <span
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-slate-900 bg-white text-lg font-bold text-slate-900 dark:border-white dark:bg-slate-900 dark:text-white sm:h-16 sm:w-16 sm:text-xl"
                    aria-hidden
                  >
                    {step.number}
                  </span>
                  {index < STEPS.length - 1 && (
                    <span
                      className="hidden h-0.5 flex-1 bg-slate-200 dark:bg-slate-700 sm:block"
                      aria-hidden
                    />
                  )}
                </div>
                <div className="mt-8 w-full sm:mt-10">
                  <div
                    className="flex flex-col rounded-[12px] border border-slate-200/80 bg-white p-7 transition-all duration-200 hover:-translate-y-1.5 dark:border-slate-800 dark:bg-slate-900/50"
                    style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }}
                  >
                    <span
                      className="mb-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      aria-hidden
                    >
                      {step.icon}
                    </span>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {step.label}
                    </h3>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

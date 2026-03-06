import Link from "next/link";

const ASSURANCE_ITEMS = [
  {
    title: "Compliant by design",
    description: "Tender responses aligned to your governance and compliance requirements.",
  },
  {
    title: "On-time delivery",
    description: "Dedicated bid management with clear milestones and accountability.",
  },
  {
    title: "Quality assured",
    description: "Structured review and sign-off before submission.",
  },
];

export interface ProcurementAssuranceSidebarProps {
  className?: string;
}

/**
 * Two-column section: main copy + sidebar with assurance points.
 */
export function ProcurementAssuranceSidebar({ className = "" }: ProcurementAssuranceSidebarProps) {
  return (
    <section
      className={`py-12 sm:py-16 lg:py-20 ${className}`.trim()}
      aria-labelledby="assurance-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 id="assurance-title" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Procurement Assurance
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              We support enterprise buyers with end-to-end tender response: from pack analysis and
              compliance mapping to written responses and submission. Our teams work to your
              timelines and quality standards so you can focus on strategy.
            </p>
            <div className="mt-6">
              <Link
                href="/tenders"
                className="inline-flex items-center text-sm font-semibold text-slate-900 dark:text-white hover:underline"
              >
                How we support tenders
                <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
          <aside className="mt-10 lg:col-span-5 lg:mt-0" aria-label="Assurance highlights">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/50 sm:p-8">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                What you can expect
              </h3>
              <ul className="mt-6 space-y-6">
                {ASSURANCE_ITEMS.map((item, index) => (
                  <li key={index} className="flex gap-4">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white dark:bg-white dark:text-slate-900"
                      aria-hidden
                    >
                      {index + 1}
                    </span>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white">{item.title}</h4>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

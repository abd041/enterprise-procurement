import Link from "next/link";

const FEATURES = [
  {
    title: "Dedicated Bid Management Office",
    description: "Experienced bid managers who understand complex ITT and RFP requirements.",
  },
  {
    title: "Programme governance (RAIDs, change control)",
    description: "Structured approval, sign-off and change control throughout the bid.",
  },
  {
    title: "Supply chain assurance",
    description: "Verified, framework-aligned suppliers with full visibility and traceability.",
  },
  {
    title: "Multi-site rollout capability",
    description: "UK and Germany delivery with coordinated installation and handover.",
  },
  {
    title: "SLA support structures",
    description: "Defined service levels, escalation paths and regular reporting.",
  },
  {
    title: "Audit-ready documentation",
    description: "Compliance evidence and documentation aligned to your audit requirements.",
  },
];

function CheckIcon() {
  return (
    <svg
      className="h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-500"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export interface BuiltToWinTendersProps {
  className?: string;
}

/**
 * "Built to Win Large Tenders" section with icon bullet rows in two columns.
 */
export function BuiltToWinTenders({ className = "" }: BuiltToWinTendersProps) {
  const mid = Math.ceil(FEATURES.length / 2);
  const leftColumn = FEATURES.slice(0, mid);
  const rightColumn = FEATURES.slice(mid);

  return (
    <section
      className={`bg-slate-50 py-[120px] dark:bg-slate-900/30 ${className}`.trim()}
      aria-labelledby="built-to-win-title"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
          <h2
            id="built-to-win-title"
            className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]"
          >
            Built to Win Large Tenders
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg lg:mt-5">
            We combine deep procurement experience with structured processes to deliver
            high-quality, compliant tender responses on time.
          </p>
        </div>
        <div className="mx-auto mt-14 grid max-w-4xl gap-x-12 gap-y-10 sm:mt-16 sm:grid-cols-2 lg:gap-x-16 lg:gap-y-12">
          <ul className="space-y-8 sm:space-y-10" aria-label="Key capabilities">
            {leftColumn.map((feature, index) => (
              <li key={index} className="flex gap-4 sm:gap-5">
                <span className="mt-0.5" aria-hidden>
                  <CheckIcon />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold leading-snug text-slate-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <ul className="space-y-8 sm:space-y-10" aria-label="Key capabilities">
            {rightColumn.map((feature, index) => (
              <li key={index} className="flex gap-4 sm:gap-5">
                <span className="mt-0.5" aria-hidden>
                  <CheckIcon />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold leading-snug text-slate-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-12 text-center sm:mt-14 lg:mt-16">
          <Link
            href="/tenders"
            className="inline-flex rounded-lg bg-slate-900 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
          >
            Submit a tender pack
          </Link>
        </div>
      </div>
    </section>
  );
}

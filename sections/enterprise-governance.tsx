import Link from "next/link";

const GOVERNANCE_ITEMS = [
  {
    title: "Compliance frameworks",
    description: "Responses aligned to your policy, regulatory and audit requirements.",
    href: "/compliance",
  },
  {
    title: "Governance & risk",
    description: "Clear accountability, sign-off and risk management throughout the bid.",
    href: "/compliance",
  },
  {
    title: "SLA & reporting",
    description: "Defined service levels and regular reporting so you stay in control.",
    href: "/services",
  },
];

export interface EnterpriseGovernanceProps {
  className?: string;
}

/**
 * Enterprise Governance section with three pillar cards.
 */
export function EnterpriseGovernance({ className = "" }: EnterpriseGovernanceProps) {
  return (
    <section
      className={`py-[120px] ${className}`.trim()}
      aria-labelledby="governance-title"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
          <h2 id="governance-title" className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            Enterprise Governance
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400 sm:text-lg lg:mt-5">
            Procurement processes that fit your governance, compliance and reporting needs.
          </p>
        </div>
        <div className="mt-14 grid gap-8 sm:mt-16 md:grid-cols-3" style={{ gap: "32px" }}>
          {GOVERNANCE_ITEMS.map((item) => (
            <Link
              key={item.href + item.title}
              href={item.href}
              className="group flex flex-col rounded-[12px] border border-slate-200/80 bg-white p-7 transition-all duration-200 hover:-translate-y-1.5 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700"
              style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }}
            >
              <h3 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
              <span className="mt-6 inline-flex items-center text-sm font-semibold text-slate-900 dark:text-white group-hover:underline">
                Learn more
                <svg className="ml-1.5 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

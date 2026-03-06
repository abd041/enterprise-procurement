const ICON_CLASS = "h-8 w-8";

const COLUMNS = [
  {
    title: "Enterprise Governance",
    icon: (
      <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    items: [
      "Structured approval and sign-off at key milestones",
      "Clear accountability and role-based access",
      "Audit-ready documentation and change control",
      "Alignment to your policy and compliance frameworks",
      "Dedicated governance and escalation contacts",
    ],
  },
  {
    title: "Supply Chain Assurance",
    icon: (
      <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    items: [
      "Verified and framework-aligned suppliers",
      "Supply chain visibility and traceability",
      "Risk-assessed sourcing and contingency options",
      "UK and Germany delivery and support capability",
      "Quality and compliance checks through the chain",
    ],
  },
  {
    title: "Service Continuity",
    icon: (
      <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    items: [
      "Defined SLAs and escalation paths",
      "Business continuity and disaster recovery support",
      "Proactive monitoring and incident management",
      "Regular service reviews and improvement plans",
      "Transition and exit planning when required",
    ],
  },
];

export interface EnterpriseDeliveryGovernanceProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

/**
 * Enterprise Delivery Governance: 3 columns with bullet points describing capabilities.
 */
export function EnterpriseDeliveryGovernance({
  title = "Enterprise Delivery Governance",
  subtitle,
  className = "",
}: EnterpriseDeliveryGovernanceProps) {
  return (
    <section
      className={`py-[120px] bg-[#f6f8fb] dark:bg-slate-900/40 ${className}`.trim()}
      aria-labelledby="enterprise-delivery-governance-title"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
          <h2
            id="enterprise-delivery-governance-title"
            className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg lg:mt-5">
              {subtitle}
            </p>
          )}
        </div>
        <div className="mt-14 grid gap-8 sm:mt-16 md:grid-cols-3" style={{ gap: "32px" }}>
          {COLUMNS.map((column) => (
            <div
              key={column.title}
              className="rounded-[12px] border border-slate-200/80 bg-white p-7 transition-all duration-200 hover:-translate-y-1.5 dark:border-slate-700 dark:bg-slate-900/60"
              style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }}
            >
              <span
                className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                aria-hidden
              >
                {column.icon}
              </span>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
                {column.title}
              </h3>
              <ul className="mt-5 space-y-4" role="list">
                {column.items.map((item, index) => (
                  <li
                    key={index}
                    className="flex gap-3 text-base leading-relaxed text-slate-600 dark:text-slate-400"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500"
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

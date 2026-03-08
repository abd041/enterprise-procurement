const ASSURANCE_BULLETS = [
  "Compliance documentation packs",
  "Supplier governance models",
  "Service level agreement frameworks",
  "Reporting templates for enterprise environments",
  "Procurement due diligence documentation",
];

export interface ProcurementAssuranceSectionProps {
  /** Optional section title */
  title?: string;
  /** Optional section subtitle */
  subtitle?: string;
  className?: string;
}

/**
 * Procurement Assurance section: intro paragraph, bullet list and closing sentence.
 */
export function ProcurementAssuranceSection({
  title = "Procurement Assurance",
  subtitle = "Our delivery model is structured to support organisations operating within enterprise procurement and public sector governance frameworks.",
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
        <div className="mx-auto mt-14 max-w-2xl lg:max-w-3xl sm:mt-16">
          <p className="text-center text-base text-slate-700 dark:text-slate-300 sm:text-lg">
            We provide procurement-ready documentation including:
          </p>
          <ul className="mt-6 space-y-3 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg" role="list">
            {ASSURANCE_BULLETS.map((item, index) => (
              <li key={index} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            These resources help procurement teams evaluate suppliers efficiently while maintaining transparency and compliance.
          </p>
        </div>
      </div>
    </section>
  );
}

const PUBLIC_SECTOR_ORGS = [
  "Local authorities",
  "Schools and multi-academy trusts",
  "Universities and colleges",
  "Healthcare organisations",
  "Government departments",
];

export interface SectorCoverageSectionProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

/**
 * Public Sector Technology Supply section: intro, bullet list and closing sentence.
 */
export function SectorCoverageSection({
  title = "Public Sector Technology Supply",
  subtitle = "We support public sector organisations with secure and compliant technology procurement programmes aligned with government procurement processes.",
  className = "",
}: SectorCoverageSectionProps) {
  return (
    <section
      className={`py-[120px] ${className}`.trim()}
      aria-labelledby="sector-coverage-title"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
          <h2
            id="sector-coverage-title"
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
        <div className="mx-auto mt-14 max-w-2xl lg:max-w-3xl sm:mt-16">
          <p className="text-center text-base text-slate-700 dark:text-slate-300 sm:text-lg">
            Organisations we support include:
          </p>
          <ul className="mt-6 space-y-3 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg" role="list">
            {PUBLIC_SECTOR_ORGS.map((item, index) => (
              <li key={index} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            Our services include bulk device supply, infrastructure upgrades, cybersecurity implementation and asset lifecycle management.
          </p>
        </div>
      </div>
    </section>
  );
}

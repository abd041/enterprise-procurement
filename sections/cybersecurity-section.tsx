const CYBERSECURITY_ITEMS = [
  "Security architecture consulting",
  "Cloud security implementation",
  "Vulnerability management",
  "Penetration testing coordination",
  "Security governance and compliance support",
];

export interface CybersecuritySectionProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

/**
 * Enterprise Cybersecurity Solutions section: intro, bullet list and closing sentence.
 */
export function CybersecuritySection({
  title = "Enterprise Cybersecurity Solutions",
  subtitle = "Our cybersecurity services help organisations protect infrastructure, systems and sensitive data against evolving cyber threats.",
  className = "",
}: CybersecuritySectionProps) {
  return (
    <section
      className={`py-[120px] bg-slate-50 dark:bg-slate-900/30 ${className}`.trim()}
      aria-labelledby="cybersecurity-title"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
          <h2
            id="cybersecurity-title"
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
          <p className="text-center text-base font-medium text-slate-700 dark:text-slate-300 sm:text-lg">
            Our expertise includes:
          </p>
          <ul className="mt-6 space-y-3 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg" role="list">
            {CYBERSECURITY_ITEMS.map((item, index) => (
              <li key={index} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            We support organisations implementing recognised security frameworks including ISO 27001 principles and modern cybersecurity best practices.
          </p>
        </div>
      </div>
    </section>
  );
}

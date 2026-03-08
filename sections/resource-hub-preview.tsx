import Link from "next/link";

const RESOURCE_ITEMS = [
  "Compliance documentation packs",
  "Governance framework documentation",
  "Service level agreement templates",
  "Reporting structure examples",
  "Supplier onboarding documentation",
];

export interface ResourceHubPreviewProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

/**
 * Procurement Resources section: intro, bullet list, closing sentence and CTA to /resources.
 */
export function ResourceHubPreview({
  title = "Procurement Resources",
  subtitle = "Procurement teams often require structured documentation when evaluating suppliers. We provide resources designed to support these evaluation processes.",
  className = "",
}: ResourceHubPreviewProps) {
  return (
    <section
      className={`py-[120px] ${className}`.trim()}
      aria-labelledby="resource-hub-preview-title"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
          <h2
            id="resource-hub-preview-title"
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
            Available documentation includes:
          </p>
          <ul className="mt-6 space-y-3 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg" role="list">
            {RESOURCE_ITEMS.map((item, index) => (
              <li key={index} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            These resources are available upon request.
          </p>
          <div className="mt-10 flex justify-center">
            <Link
              href="/resources"
              className="inline-flex rounded-lg bg-slate-900 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
            >
              View all resources
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

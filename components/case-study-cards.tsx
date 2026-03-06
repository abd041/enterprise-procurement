import Link from "next/link";

export interface CaseStudyItem {
  title: string;
  excerpt: string;
  href: string;
  /** Optional meta (e.g. sector, date) */
  meta?: string;
  /** Optional image or thumbnail (ReactNode) */
  image?: React.ReactNode;
}

export interface CaseStudyCardsProps {
  cases: CaseStudyItem[];
  title?: string;
  subtitle?: string;
  className?: string;
  columns?: 2 | 3;
}

export function CaseStudyCards({
  cases: caseStudies,
  title,
  subtitle,
  className = "",
  columns = 3,
}: CaseStudyCardsProps) {
  const gridClass = columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section className={`py-12 sm:py-16 ${className}`.trim()} aria-labelledby="case-studies-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
            {title && (
              <h2 id="case-studies-title" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-base text-slate-600 dark:text-slate-400">{subtitle}</p>
            )}
          </div>
        )}
        <div className={`mt-10 grid gap-6 ${gridClass} sm:mt-12`}>
          {caseStudies.map((item) => (
            <article
              key={item.href}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900/50"
            >
              {item.image && (
                <div className="aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                  {item.image}
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                {item.meta && (
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {item.meta}
                  </p>
                )}
                <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                  <Link href={item.href} className="hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:focus-visible:outline-white">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">
                  {item.excerpt}
                </p>
                <Link
                  href={item.href}
                  className="mt-4 inline-flex items-center text-sm font-medium text-slate-900 dark:text-white hover:underline"
                >
                  Read case study
                  <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

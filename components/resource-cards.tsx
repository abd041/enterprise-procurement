import Link from "next/link";

export interface ResourceItem {
  title: string;
  type?: string;
  href: string;
  /** Optional short description */
  description?: string;
  /** Optional meta (e.g. "PDF", "5 min read") */
  meta?: string;
}

export interface ResourceCardsProps {
  resources: ResourceItem[];
  title?: string;
  subtitle?: string;
  className?: string;
  columns?: 2 | 3 | 4;
}

const columnClasses = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

export function ResourceCards({
  resources,
  title,
  subtitle,
  className = "",
  columns = 3,
}: ResourceCardsProps) {
  return (
    <section className={`py-12 sm:py-16 ${className}`.trim()} aria-labelledby="resources-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
            {title && (
              <h2 id="resources-title" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-base text-slate-600 dark:text-slate-400">{subtitle}</p>
            )}
          </div>
        )}
        <div className={`mt-10 grid gap-6 ${columnClasses[columns]} sm:mt-12`}>
          {resources.map((resource) => (
            <Link
              key={resource.href}
              href={resource.href}
              className="group flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700"
            >
              {(resource.type || resource.meta) && (
                <div className="mb-2 flex items-center gap-2">
                  {resource.type && (
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                      {resource.type}
                    </span>
                  )}
                  {resource.meta && (
                    <span className="text-xs text-slate-500 dark:text-slate-400">{resource.meta}</span>
                  )}
                </div>
              )}
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:underline">
                {resource.title}
              </h3>
              {resource.description && (
                <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">
                  {resource.description}
                </p>
              )}
              <span className="mt-4 inline-flex items-center text-sm font-medium text-slate-900 dark:text-white group-hover:underline">
                View resource
                <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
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

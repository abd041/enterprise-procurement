import Link from "next/link";
import { ReactNode } from "react";

export interface SectorItem {
  title: string;
  description: string;
  href: string;
  /** Optional icon or image */
  icon?: ReactNode;
}

export interface SectorGridProps {
  sectors: SectorItem[];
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

export function SectorGrid({
  sectors,
  title,
  subtitle,
  className = "",
  columns = 3,
}: SectorGridProps) {
  return (
    <section className={`py-[120px] ${className}`.trim()} aria-labelledby="sector-grid-title">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
            {title && (
              <h2 id="sector-grid-title" className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg lg:mt-5">
                {subtitle}
              </p>
            )}
          </div>
        )}
        <div className={`mt-14 grid sm:mt-16 ${columnClasses[columns]}`} style={{ gap: "32px" }}>
          {sectors.map((sector) => (
            <Link
              key={sector.title}
              href={sector.href}
              className="group relative flex flex-col overflow-hidden rounded-[12px] border border-slate-200/80 bg-white p-7 transition-all duration-200 hover:-translate-y-1.5 hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60"
              style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }}
            >
              {sector.icon && (
                <span
                  className="mb-6 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 transition-colors group-hover:bg-slate-200 group-hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:group-hover:bg-slate-700 dark:group-hover:text-white"
                  aria-hidden
                >
                  {sector.icon}
                </span>
              )}
              <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                {sector.title}
              </h3>
              <p className="mt-3 flex-1 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                {sector.description}
              </p>
              <span className="mt-6 inline-flex items-center text-sm font-semibold text-slate-900 dark:text-white group-hover:underline">
                Explore sector
                <svg className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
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

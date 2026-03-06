import { ReactNode } from "react";

export interface PackRequestPanelProps {
  title: string;
  description?: string;
  /** Form content or custom children */
  children: ReactNode;
  className?: string;
  /** Optional side content (e.g. contact info, FAQ) */
  sidebar?: ReactNode;
}

export function PackRequestPanel({
  title,
  description,
  children,
  className = "",
  sidebar,
}: PackRequestPanelProps) {
  return (
    <section
      className={`py-12 sm:py-16 ${className}`.trim()}
      aria-labelledby="pack-request-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
            <div className="border-b border-slate-200 bg-slate-50 px-6 py-6 dark:border-slate-800 dark:bg-slate-800/50 sm:px-8 sm:py-8">
              <h2 id="pack-request-title" className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                {title}
              </h2>
              {description && (
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 sm:text-base">
                  {description}
                </p>
              )}
            </div>
            <div className={sidebar ? "lg:flex" : ""}>
              <div className="flex-1 px-6 py-6 sm:px-8 sm:py-8">{children}</div>
              {sidebar && (
                <aside className="border-t border-slate-200 bg-slate-50 px-6 py-6 dark:border-slate-800 dark:bg-slate-800/30 lg:border-t-0 lg:border-l lg:w-80 lg:px-8 lg:py-8">
                  {sidebar}
                </aside>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

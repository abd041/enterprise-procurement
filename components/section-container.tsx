import { ReactNode } from "react";

export interface SectionContainerProps {
  children: ReactNode;
  /** Optional section title (renders as h2) */
  title?: string;
  /** Optional section subtitle/description */
  subtitle?: string;
  className?: string;
  /** HTML section id for anchor links */
  id?: string;
  /** Background variant */
  variant?: "default" | "muted";
}

export function SectionContainer({
  children,
  title,
  subtitle,
  className = "",
  id,
  variant = "default",
}: SectionContainerProps) {
  const bgClass = variant === "muted" ? "bg-slate-50 dark:bg-slate-900/30" : "";

  return (
    <section
      id={id}
      className={`py-12 sm:py-16 lg:py-20 ${bgClass} ${className}`.trim()}
      aria-labelledby={title ? "section-title" : undefined}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
            {title && (
              <h2
                id="section-title"
                className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-base text-slate-600 dark:text-slate-400 sm:text-lg">
                {subtitle}
              </p>
            )}
          </div>
        )}
        <div className={title || subtitle ? "mt-10 sm:mt-12" : ""}>{children}</div>
      </div>
    </section>
  );
}

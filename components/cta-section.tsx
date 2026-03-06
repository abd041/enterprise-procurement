import Link from "next/link";
import { ReactNode } from "react";

export interface CTASectionProps {
  title: string;
  description?: string;
  /** Primary CTA */
  primaryAction?: {
    label: string;
    href: string;
  };
  /** Secondary CTA (optional) */
  secondaryAction?: {
    label: string;
    href: string;
  };
  /** Or custom content instead of action buttons */
  children?: ReactNode;
  className?: string;
  variant?: "default" | "emerald" | "dark" | "gradient";
  /** Larger padding for prominent CTA (e.g. final section) */
  size?: "default" | "large";
}

export function CTASection({
  title,
  description,
  primaryAction,
  secondaryAction,
  children,
  className = "",
  variant = "default",
  size = "default",
}: CTASectionProps) {
  const variantClasses = {
    default:
      "bg-slate-900 text-white dark:bg-slate-950",
    emerald:
      "bg-emerald-600 text-white dark:bg-emerald-700",
    dark:
      "bg-slate-950 text-white dark:bg-slate-900",
    gradient:
      "bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 text-white dark:from-slate-800 dark:via-slate-900 dark:to-slate-950",
  };

  const sizeClasses = {
    default: "py-16 sm:py-20",
    large: "py-[160px]",
  };

  const isLarge = size === "large";

  return (
    <section
      className={`${sizeClasses[size]} ${variantClasses[variant]} ${className}`.trim()}
      aria-labelledby="cta-title"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="cta-title"
            className={`font-bold tracking-tight ${isLarge ? "text-3xl sm:text-[36px] lg:text-[40px]" : "text-2xl sm:text-3xl lg:text-4xl"}`}
          >
            {title}
          </h2>
          {description && (
            <p className={`mt-4 text-base opacity-90 sm:text-lg ${isLarge ? "sm:mt-5" : ""}`}>
              {description}
            </p>
          )}
          {(primaryAction || secondaryAction || children) && (
            <div className={`mt-8 flex flex-wrap justify-center sm:mt-10 ${isLarge ? "gap-5" : "gap-4"}`}>
              {primaryAction && (
                <Link
                  href={primaryAction.href}
                  className={`inline-flex rounded-xl font-semibold shadow-sm transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${isLarge ? "bg-white px-8 py-4 text-base text-slate-900 hover:-translate-y-0.5 hover:bg-slate-100 sm:px-10 sm:py-4 sm:text-lg" : "rounded-lg bg-white px-5 py-2.5 text-sm text-slate-900 hover:bg-slate-100"}`}
                >
                  {primaryAction.label}
                </Link>
              )}
              {secondaryAction && (
                <Link
                  href={secondaryAction.href}
                  className={`inline-flex rounded-xl border-2 border-white/80 font-semibold transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${isLarge ? "px-8 py-4 text-base text-white hover:-translate-y-0.5 hover:bg-white/10 sm:px-10 sm:py-4 sm:text-lg" : "rounded-lg px-5 py-2.5 text-sm text-white hover:bg-white/10"}`}
                >
                  {secondaryAction.label}
                </Link>
              )}
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

import { ReactNode } from "react";

export interface TrustStripItem {
  /** Label or name to display (e.g. company name, certification) */
  label: string;
  /** Optional link URL */
  href?: string;
  /** Optional custom content (e.g. logo image) */
  content?: ReactNode;
}

export interface TrustStripProps {
  /** Title above the strip (e.g. "Trusted by" or "Certifications") */
  title?: string;
  items: TrustStripItem[];
  className?: string;
  /** Visual style */
  variant?: "default" | "bordered" | "muted";
}

export function TrustStrip({
  title,
  items,
  className = "",
  variant = "default",
}: TrustStripProps) {
  const variantClasses = {
    default: "border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950",
    bordered: "border border-slate-200 rounded-xl bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50",
    muted: "bg-slate-50 dark:bg-slate-900/30",
  };

  return (
    <section
      className={`py-8 sm:py-10 ${variantClasses[variant]} ${className}`.trim()}
      aria-label={title ?? "Trusted partners and certifications"}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {title && (
          <p className="mb-6 text-center text-sm font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {title}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 lg:gap-16">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-center text-slate-600 dark:text-slate-400"
            >
              {item.href ? (
                <a
                  href={item.href}
                  className="transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:focus-visible:outline-white"
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {item.content ?? item.label}
                </a>
              ) : (
                <span>{item.content ?? item.label}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

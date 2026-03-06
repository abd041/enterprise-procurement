import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

export interface ServiceItem {
  title: string;
  description: string;
  href: string;
  /** Optional icon or badge */
  icon?: ReactNode;
  /** Optional top image URL (renders 220px height with hover zoom) */
  imageUrl?: string;
}

export interface ServiceGridProps {
  services: ServiceItem[];
  title?: string;
  subtitle?: string;
  className?: string;
  columns?: 2 | 3 | 4;
  /** Gap between cards (default: gap-8) */
  gap?: "normal" | "large";
}

export function ServiceGrid({
  services,
  title,
  subtitle,
  className = "",
  columns = 3,
  gap = "large",
}: ServiceGridProps) {
  const gridClass =
    columns === 2
      ? "sm:grid-cols-2"
      : columns === 4
        ? "sm:grid-cols-2 lg:grid-cols-4"
        : "sm:grid-cols-2 lg:grid-cols-3";

  const gapClass = gap === "large" ? "gap-8 sm:gap-10 lg:gap-12" : "gap-6";

  return (
    <section className={`py-[120px] ${className}`.trim()} aria-labelledby="service-grid-title">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
            {title && (
              <h2 id="service-grid-title" className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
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
        <div className={`mt-14 grid ${gapClass} ${gridClass} sm:mt-16`} style={{ gap: "32px" }}>
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group flex flex-col overflow-hidden rounded-[12px] border border-slate-200/80 bg-white transition-all duration-200 hover:-translate-y-1.5 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700"
              style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }}
            >
              {service.imageUrl && (
                <div className="relative h-[220px] w-full shrink-0 overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <Image
                    src={service.imageUrl}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-7">
                {service.icon && (
                  <div className="mb-4 text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white">
                    {service.icon}
                  </div>
                )}
                <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center text-sm font-medium text-slate-900 dark:text-white group-hover:underline">
                  Learn more
                  <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

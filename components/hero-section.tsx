import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

export interface HeroSectionProps {
  title: string;
  subtitle?: string;
  /** Primary CTA (e.g. button) */
  primaryAction?: { label: string; href: string };
  /** Secondary CTA */
  secondaryAction?: { label: string; href: string };
  /** Custom content instead of/in addition to primary/secondary actions */
  children?: ReactNode;
  /** Short trust points shown below CTAs */
  trustItems?: string[];
  /** Optional background image URL (Next.js Image optimized, LCP priority) */
  backgroundImageUrl?: string;
  className?: string;
  variant?: "default" | "muted" | "dark";
  /** Larger hero with 180px padding, 60px headline, darker overlay, more CTA spacing */
  heroSize?: "default" | "large" | "sectors" | "hardware" | "software" | "logistics";
}

export function HeroSection({
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  children,
  trustItems,
  backgroundImageUrl,
  className = "",
  variant = "default",
  heroSize = "default",
}: HeroSectionProps) {
  const hasBackgroundImage = Boolean(backgroundImageUrl);
  const useLightText = variant === "dark" || hasBackgroundImage;
  const isLargeHero = heroSize === "large";
  const isSectorsHero = heroSize === "sectors";
  const isHardwareHero = heroSize === "hardware";
  const isSoftwareHero = heroSize === "software";
  const isLogisticsHero = heroSize === "logistics";

  const variantClasses = {
    default: "bg-white dark:bg-slate-950",
    muted: "bg-slate-50 dark:bg-slate-900/50",
    dark: "bg-slate-900 text-white dark:bg-slate-950",
  };

  const paddingClass =
    isHardwareHero || isSoftwareHero || isLogisticsHero
      ? "py-20 sm:py-24 lg:py-[180px]"
      : isSectorsHero
        ? "py-20 sm:py-24 lg:py-[170px]"
        : isLargeHero
          ? "py-20 sm:py-24 lg:py-[180px]"
          : "py-20 sm:py-24 lg:py-[160px]";
  const headlineClass =
    isLargeHero || isSectorsHero || isHardwareHero || isSoftwareHero || isLogisticsHero
      ? "text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-[60px]"
      : "text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-[56px]";
  const overlayGradient = isHardwareHero || isSoftwareHero || isLogisticsHero
    ? "linear-gradient(90deg, #061a33, #061a33cc)"
    : isSectorsHero
      ? "linear-gradient(90deg, #071a33, #071a33cc)"
      : isLargeHero
        ? "linear-gradient(90deg, #081a35, #081a35cc)"
        : "linear-gradient(90deg, #0c1e3a, #0c1e3acc)";
  const ctaMarginClass = isLargeHero || isSectorsHero || isHardwareHero || isSoftwareHero || isLogisticsHero ? "mt-8" : "mt-10 sm:mt-12";
  const sectionBg =
    !hasBackgroundImage
      ? variantClasses[variant]
      : isHardwareHero || isSoftwareHero || isLogisticsHero
        ? "bg-[#061a33]"
        : isSectorsHero
          ? "bg-[#071a33]"
          : isLargeHero
            ? "bg-[#081a35]"
            : "bg-[#0c1e3a]";

  return (
    <section
      className={`relative ${paddingClass} ${sectionBg} ${className}`.trim()}
      aria-labelledby="hero-title"
    >
      {hasBackgroundImage && backgroundImageUrl && (
        <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden>
          <Image
            src={backgroundImageUrl}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 opacity-95"
            style={{ background: overlayGradient }}
            aria-hidden
          />
        </div>
      )}
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className={`mx-auto text-center ${isLogisticsHero ? "max-w-[900px]" : "max-w-4xl"}`}>
          <h1
            id="hero-title"
            className={`${headlineClass} ${
              useLightText ? "text-white" : "text-slate-900 dark:text-white"
            }`}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={`mt-6 text-base sm:text-lg lg:text-xl ${
                useLightText ? "text-slate-200" : "text-slate-600 dark:text-slate-400"
              } ${isLogisticsHero ? "mx-auto max-w-[700px] opacity-90" : ""}`}
            >
              {subtitle}
            </p>
          )}
          <div className={`${ctaMarginClass} flex flex-wrap justify-center gap-4 sm:gap-5`}>
            {primaryAction && (
              <Link
                href={primaryAction.href}
                className={
                  useLightText
                    ? `${isSoftwareHero || isLogisticsHero ? "rounded-lg px-7 py-3.5 font-semibold" : "rounded-xl text-base font-bold"} bg-white text-base text-slate-900 shadow-lg transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${isSectorsHero || isHardwareHero ? "px-[22px] py-3 sm:text-lg" : ""} ${isSoftwareHero || isLogisticsHero ? "sm:text-lg" : isSectorsHero || isHardwareHero ? "" : "px-10 py-4 sm:px-12 sm:py-5 sm:text-lg"}`
                    : `${isSoftwareHero || isLogisticsHero ? "rounded-lg px-7 py-3.5 font-semibold" : "rounded-xl text-base font-bold"} bg-slate-900 text-base text-white shadow-lg transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 dark:focus-visible:outline-white ${isSectorsHero || isHardwareHero ? "px-[22px] py-3 sm:text-lg" : ""} ${isSoftwareHero || isLogisticsHero ? "sm:text-lg" : isSectorsHero || isHardwareHero ? "" : "px-10 py-4 sm:px-12 sm:py-5 sm:text-lg"}`
                }
              >
                {primaryAction.label}
              </Link>
            )}
            {secondaryAction && (
              <Link
                href={secondaryAction.href}
                className={
                  useLightText
                    ? `${isSoftwareHero || isLogisticsHero ? "rounded-lg px-7 py-3.5 font-semibold" : "rounded-xl px-10 py-4 text-base font-semibold"} border-2 border-white bg-white/10 text-white backdrop-blur-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${isSectorsHero || isHardwareHero ? "px-[22px] py-3 sm:text-lg" : ""} ${isSoftwareHero || isLogisticsHero ? "sm:text-lg" : isSectorsHero || isHardwareHero ? "" : "sm:px-12 sm:py-5 sm:text-lg"}`
                    : `rounded-xl border-2 border-slate-300 bg-transparent px-10 py-4 text-base font-semibold text-slate-900 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:border-slate-600 dark:text-white dark:hover:bg-slate-800 dark:focus-visible:outline-white ${isSectorsHero || isHardwareHero ? "px-[22px] py-3 sm:text-lg" : "sm:px-12 sm:py-5 sm:text-lg"}`
                }
              >
                {secondaryAction.label}
              </Link>
            )}
            {children}
          </div>
          {trustItems && trustItems.length > 0 && (
            <div
              className={`mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm sm:mt-12 sm:gap-x-8 ${
                useLightText ? "text-slate-300" : "text-slate-600 dark:text-slate-400"
              }`}
            >
              {trustItems.map((item, index) => (
                <span key={index} className="flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      useLightText ? "bg-emerald-400" : "bg-emerald-600 dark:bg-emerald-500"
                    }`}
                    aria-hidden
                  />
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

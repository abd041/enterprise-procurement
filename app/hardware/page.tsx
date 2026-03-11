import type { Metadata } from "next";
import Link from "next/link";
import { HeroSection } from "@/components";
import { ProcurementTrustFooter, SupplierInformationPanel } from "@/sections";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "ENTERPRISE HARDWARE SUPPLY",
  description:
    "Enterprise hardware environments for organisations requiring reliable IT infrastructure and workforce technology. Major enterprise vendors and structured rollout coordination.",
  path: "/hardware",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=85";

const HARDWARE_CATEGORIES = [
  "Business laptops",
  "Enterprise desktops",
  "Workstations",
  "Monitors and peripherals",
  "Servers and storage",
  "Networking equipment",
];

const DEPLOYMENT_ITEMS = [
  { title: "Staging Coordination", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" },
  { title: "Asset Tagging", icon: "M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7a2 2 0 010-2.828l7-7A1.994 1.994 0 0112 3h5" },
  { title: "Deployment Sequencing", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" },
  { title: "Acceptance Reporting", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { title: "Remediation Workflow", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
];

const COMMERCIAL_ITEMS = [
  {
    title: "Pricing schedules aligned to evaluation templates",
    description: "Commercial schedules formatted to match tender and framework evaluation requirements.",
    icon: "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z",
  },
  {
    title: "Clear lead-time visibility",
    description: "Transparent delivery windows and availability to support project planning.",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Substitutions governance",
    description: "Controlled process for any product substitutions with full documentation.",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
  {
    title: "Transparent assumptions",
    description: "Clear basis for pricing and scope so evaluators can assess fairly.",
    icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
];

export default function HardwarePage() {
  return (
    <>
      <HeroSection
        title="ENTERPRISE HARDWARE SUPPLY"
        subtitle="Enterprise hardware environments for organisations requiring reliable IT infrastructure and workforce technology. Major enterprise vendors and structured rollout coordination."
        primaryAction={{ label: "Request Pricing", href: "/contact" }}
        secondaryAction={{ label: "Discuss a Requirement", href: "/contact" }}
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="hardware"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-[3fr_1fr] lg:gap-12 lg:py-12">
          <div className="space-y-16 py-12 lg:py-0">
            <section aria-labelledby="hardware-overview-title">
              <h2 id="hardware-overview-title" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                ENTERPRISE HARDWARE SUPPLY
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                We supply enterprise hardware environments for organisations requiring reliable IT infrastructure and workforce technology.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                Our capability covers major enterprise vendors and structured rollout coordination including staging, asset tagging and multi-site deployment support.
              </p>
            </section>

            <section aria-labelledby="hardware-categories-title">
              <h2 id="hardware-categories-title" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                HARDWARE CATEGORIES
              </h2>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base" role="list">
                {HARDWARE_CATEGORIES.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="deployment-title" className="rounded-[12px] border border-slate-200/80 bg-slate-50/50 py-8 px-6 dark:border-slate-800 dark:bg-slate-900/30 sm:px-8">
              <h2 id="deployment-title" className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                Deployment and implementation support
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                We provide structured support for rollout and implementation including:
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base" role="list">
                {DEPLOYMENT_ITEMS.map((item) => (
                  <li key={item.title} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
                    {item.title}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center rounded-[10px] bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
              >
                Request Supplier Information
              </Link>
            </section>

            <section aria-labelledby="commercial-title">
              <h2 id="commercial-title" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Commercial structure
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                Our commercial approach supports procurement-led evaluation with:
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base" role="list">
                {COMMERCIAL_ITEMS.map((item) => (
                  <li key={item.title} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
                    {item.title}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="hardware-cta-title" className="border-t border-slate-200 pt-12 dark:border-slate-800">
              <h2 id="hardware-cta-title" className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                Hardware enquiries
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                For hardware requirements, pricing or capability discussions:
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-[10px] bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
                >
                  Request Pricing
                </Link>
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center rounded-[10px] border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-400 dark:border-slate-600 dark:text-slate-100 dark:hover:border-slate-500"
                >
                  Book Introduction Call
                </Link>
              </div>
            </section>
          </div>

          <aside className="lg:pt-12 pb-12 lg:pb-0" aria-label="Supplier information">
            <div className="lg:sticky lg:top-8">
              <SupplierInformationPanel />
            </div>
          </aside>
        </div>
      </div>

      <ProcurementTrustFooter />
    </>
  );
}

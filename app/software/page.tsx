import type { Metadata } from "next";
import Link from "next/link";
import { HeroSection } from "@/components";
import { ProcurementTrustFooter, SupplierInformationPanel } from "@/sections";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "ENTERPRISE SOFTWARE AND LICENSING",
  description:
    "Enterprise software licensing and subscriptions with optimisation, renewal governance and procurement-ready commercial schedules for UK and European organisations.",
  path: "/software",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=85";

const CAPABILITY_ITEMS = [
  "Licensing strategy and vendor alignment",
  "Renewal governance and consolidation",
  "Cost optimisation and licence management",
  "Compliance assurance and audit readiness",
];

const SOFTWARE_AREAS = [
  "Microsoft licensing (Enterprise Agreements, M365, Azure)",
  "Cloud subscriptions and SaaS",
  "Security platforms",
  "Backup and disaster recovery",
  "Monitoring platforms",
  "IT Service Management (ITSM)",
  "Collaboration platforms",
  "Endpoint management tools",
];

const COMMERCIAL_ITEMS = [
  "Procurement-ready commercial schedules",
  "Vendor licensing alignment",
  "Renewal consolidation and forecasting",
  "Compliance documentation",
  "Audit-ready licensing reports",
];

export default function SoftwarePage() {
  return (
    <>
      <HeroSection
        title="ENTERPRISE SOFTWARE AND LICENSING"
        subtitle="Enterprise software licensing and subscriptions with optimisation, renewal governance and procurement-ready commercial schedules for organisations across the UK and Europe."
        primaryAction={{ label: "Request Capability Statement", href: "/contact" }}
        secondaryAction={{ label: "Discuss a Requirement", href: "/contact" }}
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="software"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-[3fr_1fr] lg:gap-12 lg:py-12">
          <div className="space-y-16 py-12 lg:py-0">
            <section aria-labelledby="software-overview-title">
              <h2 id="software-overview-title" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                ENTERPRISE SOFTWARE AND LICENSING
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                We support organisations with enterprise software licensing, subscriptions and long-term licence management.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                Our capability covers licensing strategy, renewal governance, cost optimisation and compliance assurance aligned to procurement-led buying environments.
              </p>
            </section>

            <section aria-labelledby="capabilities-title">
              <h2 id="capabilities-title" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Capabilities
              </h2>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base" role="list">
                {CAPABILITY_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="software-areas-title">
              <h2 id="software-areas-title" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Software and subscriptions we support
              </h2>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base" role="list">
                {SOFTWARE_AREAS.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="commercial-title" className="rounded-[12px] border border-slate-200/80 bg-slate-50/50 py-8 px-6 dark:border-slate-800 dark:bg-slate-900/30 sm:px-8">
              <h2 id="commercial-title" className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                Commercial structure
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                Our commercial approach supports procurement-led evaluation with:
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base" role="list">
                {COMMERCIAL_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center justify-center rounded-[10px] bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
              >
                Request Supplier Information
              </Link>
            </section>

            <section aria-labelledby="software-cta-title" className="border-t border-slate-200 pt-12 dark:border-slate-800">
              <h2 id="software-cta-title" className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                Software and licensing enquiries
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                For licensing, subscriptions or capability discussions:
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-[10px] bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
                >
                  Request Capability Statement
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

          <aside className="pb-12 lg:pt-12 lg:pb-0" aria-label="Supplier information">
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

import type { Metadata } from "next";
import Link from "next/link";
import { HeroSection } from "@/components";
import { ProcurementTrustFooter, SupplierInformationPanel } from "@/sections";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "SERVICES AND SUPPORT",
  description:
    "Enterprise managed services: deployment governance, install coordination, warranty uplifts, spares strategy and long-term support with defined SLAs and escalation for procurement-led organisations.",
  path: "/services",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&q=85";

const SERVICE_AREAS = [
  "Deployment governance",
  "Install coordination (scope-based)",
  "Warranty uplifts",
  "Spares strategy",
  "Incident triage",
  "Vendor management",
  "Named service manager option",
];

const SUPPORT_STRUCTURE = [
  "Response and resolution targets",
  "Priority-based incident management",
  "Escalation paths",
  "Reporting cadence",
  "Maintenance windows",
];

const GOVERNANCE_ITEMS = [
  "Incident workflows",
  "Escalation model",
  "Reporting and status samples",
  "Change control",
  "RMA governance",
  "Lifecycle reporting",
];

export default function ServicesPage() {
  return (
    <>
      <HeroSection
        title="SERVICES AND SUPPORT"
        subtitle="Single accountable partner for supply, install coordination and long-term support. Structured delivery governance, SLAs and operational reporting for enterprise procurement."
        primaryAction={{ label: "Discuss Service Options", href: "/contact" }}
        secondaryAction={{ label: "Book Service Call", href: "/book" }}
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="software"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-[3fr_1fr] lg:gap-12 lg:py-12">
          <div className="space-y-16 py-12 lg:py-0">
            <section aria-labelledby="services-overview-title">
              <h2 id="services-overview-title" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                SERVICES AND SUPPORT
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                We provide enterprise managed services covering deployment governance, install coordination and long-term operational support.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                Our delivery model is designed for procurement-led environments with defined service levels, escalation paths and operational reporting.
              </p>
            </section>

            <section aria-labelledby="service-areas-title">
              <h2 id="service-areas-title" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Service areas
              </h2>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base" role="list">
                {SERVICE_AREAS.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="support-title" className="rounded-[12px] border border-slate-200/80 bg-slate-50/50 py-8 px-6 dark:border-slate-800 dark:bg-slate-900/30 sm:px-8">
              <h2 id="support-title" className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                Support structure
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                Our support structure includes:
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base" role="list">
                {SUPPORT_STRUCTURE.map((item) => (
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

            <section aria-labelledby="governance-title">
              <h2 id="governance-title" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Delivery governance
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                Our service operations governance includes:
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base" role="list">
                {GOVERNANCE_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="services-cta-title" className="border-t border-slate-200 pt-12 dark:border-slate-800">
              <h2 id="services-cta-title" className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                Need a support structure for your IT environment?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                For service model, support or capability discussions:
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-[10px] bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
                >
                  Discuss Service Options
                </Link>
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center rounded-[10px] border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-400 dark:border-slate-600 dark:text-slate-100 dark:hover:border-slate-500"
                >
                  Book Service Call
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

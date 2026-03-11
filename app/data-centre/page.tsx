import type { Metadata } from "next";
import Link from "next/link";
import { HeroSection } from "@/components";
import { ProcurementTrustFooter, SupplierInformationPanel } from "@/sections";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "DATA CENTRE AND INFRASTRUCTURE",
  description:
    "Enterprise data centre supply: servers, storage, networking, power and infrastructure. Install coordination, governance and long-term support for UK and European organisations.",
  path: "/data-centre",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=1920&q=85";

const DC_CATEGORIES = [
  "Compute (servers and compute nodes)",
  "Storage (SAN, NAS, storage arrays)",
  "Networking",
  "Security appliances",
  "Racks and cabinets",
  "PDUs and power distribution",
  "UPS and power protection",
  "Optics and transceivers",
  "Structured cabling coordination",
];

const INSTALL_ITEMS = [
  "Rack / stack coordination",
  "Cabling coordination",
  "Acceptance testing",
  "Cutover scheduling support",
  "Handover documentation",
];

const GOVERNANCE_ITEMS = [
  "BOM governance and sign-off",
  "Substitutions approvals",
  "Lead-time visibility and planning",
  "Technical schedules and documentation",
  "SLA options",
  "RMA governance",
  "Lifecycle reporting",
];

export default function DataCentrePage() {
  return (
    <>
      <HeroSection
        title="DATA CENTRE AND INFRASTRUCTURE"
        subtitle="Enterprise data centre supply and deployment for organisations requiring reliable infrastructure. Servers, storage, networking, power and structured install coordination with long-term support."
        primaryAction={{ label: "Request Supplier Information", href: "/contact" }}
        secondaryAction={{ label: "Discuss a Requirement", href: "/contact" }}
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="hardware"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-[3fr_1fr] lg:gap-12 lg:py-12">
          <div className="space-y-16 py-12 lg:py-0">
            <section aria-labelledby="dc-overview-title">
              <h2 id="dc-overview-title" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                DATA CENTRE AND INFRASTRUCTURE
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                We supply enterprise data centre and infrastructure solutions for organisations requiring reliable compute, storage, networking and power environments.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                Our capability includes install coordination, acceptance support and long-term operational governance aligned to procurement-led delivery models.
              </p>
            </section>

            <section aria-labelledby="dc-categories-title">
              <h2 id="dc-categories-title" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                What we supply
              </h2>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base" role="list">
                {DC_CATEGORIES.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="install-title" className="rounded-[12px] border border-slate-200/80 bg-slate-50/50 py-8 px-6 dark:border-slate-800 dark:bg-slate-900/30 sm:px-8">
              <h2 id="install-title" className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                Deployment and implementation support
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                We provide structured support for data centre deployment including:
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base" role="list">
                {INSTALL_ITEMS.map((item) => (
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
                Commercial structure and governance
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                Our approach supports procurement-led evaluation with:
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

            <section aria-labelledby="dc-cta-title" className="border-t border-slate-200 pt-12 dark:border-slate-800">
              <h2 id="dc-cta-title" className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                Data centre enquiries
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                For data centre or infrastructure requirements:
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-[10px] bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
                >
                  Request Supplier Information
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

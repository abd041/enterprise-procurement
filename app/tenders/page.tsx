import type { Metadata } from "next";
import Link from "next/link";
import { HeroSection } from "@/components";
import {
  ProcurementTimeline,
  ProcurementTrustFooter,
  SupplierInformationPanel,
} from "@/sections";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "WORKING WITH PROCUREMENT TEAMS",
  description:
    "Supplier engagement for procurement-led sourcing processes including RFIs, RFPs, formal tenders, framework call-offs and direct procurement exercises.",
  path: "/tenders",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&q=85";

const SUPPLIER_INFORMATION_AVAILABLE = [
  "Capability statements",
  "Governance documentation",
  "SLA options",
  "Reporting frameworks",
  "Commercial structures",
] as const;

const ENGAGEMENT_PROCESS = [
  "Supplier introduction",
  "Requirement discussion",
  "Commercial and technical proposal",
  "Clarifications and evaluation",
  "Delivery mobilisation",
] as const;

export default function TendersPage() {
  return (
    <>
      <HeroSection
        title="WORKING WITH PROCUREMENT TEAMS"
        subtitle="We engage with procurement teams through structured sourcing processes including RFIs, RFPs, formal tender processes, framework call-offs and direct procurement exercises."
        primaryAction={{ label: "Request Supplier Information", href: "/contact" }}
        secondaryAction={{
          label: "Book Procurement Introduction Call",
          href: "/book",
        }}
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="software"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-[3fr_1fr] lg:gap-12 lg:py-12">
          <div className="space-y-16 py-12 lg:py-0">
            <section aria-labelledby="supplier-information-title">
              <h2
                id="supplier-information-title"
                className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
              >
                SUPPLIER INFORMATION AVAILABLE
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                The following supplier information is available for procurement
                teams on request:
              </p>
              <ul
                className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base"
                role="list"
              >
                {SUPPLIER_INFORMATION_AVAILABLE.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="engagement-process-title">
              <h2
                id="engagement-process-title"
                className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
              >
                ENGAGEMENT PROCESS
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                Typical engagement process:
              </p>
              <ul
                className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base"
                role="list"
              >
                {ENGAGEMENT_PROCESS.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside
            className="pb-12 lg:pt-12 lg:pb-0"
            aria-label="Supplier information panel"
          >
            <div className="lg:sticky lg:top-8">
              <SupplierInformationPanel />
            </div>
          </aside>
        </div>
      </div>

      <ProcurementTimeline />

      <section
        aria-labelledby="tenders-cta-title"
        className="bg-slate-50 py-16 dark:bg-slate-900/30 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2
            id="tenders-cta-title"
            className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            Evaluating technology suppliers?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            For procurement-led sourcing exercises, we can provide supplier
            information, capability documentation and structured engagement
            materials aligned to your process.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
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
              Book Procurement Introduction Call
            </Link>
          </div>
        </div>
      </section>

      <ProcurementTrustFooter />
    </>
  );
}


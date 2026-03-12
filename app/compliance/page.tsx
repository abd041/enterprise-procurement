import type { Metadata } from "next";
import { CTASection, CardGrid, HeroSection, ProcurementPacksPanel } from "@/components";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Compliance & Governance | Procurement Assurance Packs",
  description:
    "Procurement assurance documentation for tenders and frameworks: ESG, Modern Slavery, governance, supply chain transparency, insurance and reporting samples.",
  path: "/compliance",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=85";

const GOVERNANCE_EVALUATE_ITEMS = [
  {
    title: "Controlled Processes",
    description: "Documented processes and controls aligned to procurement and audit requirements.",
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
  },
  {
    title: "Escalation Paths",
    description: "Clear escalation paths and ownership for governance and compliance issues.",
    icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  },
  {
    title: "Reporting Samples",
    description: "Tender-ready reporting samples and status cadence for evaluation.",
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  },
  {
    title: "Risk Mitigation Narratives",
    description: "Structured risk mitigation and assurance narratives for tender responses.",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
  {
    title: "Tender-Aligned Responses",
    description: "Responses mapped to evaluation criteria and scoring for procurement panels.",
    icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
];

const ASSURANCE_FRAMEWORK_ITEMS = [
  {
    title: "Governance Pack",
    description: "Governance model, roles, RACI and decision-making frameworks.",
    icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3",
  },
  {
    title: "Reporting Pack",
    description: "Reporting cadence, samples and governance artefacts for procurement.",
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  },
  {
    title: "Supply Chain Assurance",
    description: "Supply chain transparency, verification and assurance documentation.",
    icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  },
  {
    title: "Service Continuity",
    description: "Service continuity and business resilience assurance for tenders.",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
];

const TRUST_ITEMS = [
  { label: "Commercial & Proposal Management", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { label: "Deployment Governance", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" },
  { label: "Supply Chain Assurance", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { label: "Service Desk", icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" },
  { label: "Compliance Documentation", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
];

function IconSvg({ path }: { path: string }) {
  return (
    <svg className="h-[22px] w-[22px] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
  );
}

function TrustIcon({ path }: { path: string }) {
  return (
    <svg className="h-6 w-6 transition-opacity duration-200 group-hover:opacity-[0.85]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
  );
}

export default function CompliancePage() {
  return (
    <>
      {/* Section 1: Hero */}
      <HeroSection
        title="Procurement Assurance: Governance, Compliance and Risk Control"
        subtitle="Structured compliance documentation, governance frameworks and reporting packs designed for enterprise procurement evaluations and tender scoring."
        primaryAction={{ label: "Request Compliance Pack", href: "/contact#upload" }}
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="logistics"
      />

      {/* Section 2: Supplier information for procurement assurance */}
      <ProcurementPacksPanel
        title="Supplier Information for Procurement Assurance"
        description="Request supplier information and example documentation to support your compliance and procurement assurance requirements."
        className="rounded-none! border-x-0"
        variant="refined"
      />

      {/* Section 3: Governance You Can Evaluate */}
      <section className="py-[120px] bg-slate-50 dark:bg-slate-900/30" aria-labelledby="governance-evaluate-title">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <h2 id="governance-evaluate-title" className="text-center text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            Governance You Can Evaluate
          </h2>
          <CardGrid columns={3} gap="lg" className="mt-14 gap-7 sm:mt-16">
            {GOVERNANCE_EVALUATE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="group flex h-full min-h-[150px] flex-col rounded-[12px] border border-slate-200/80 bg-white p-[22px] transition-all duration-[0.25s] ease-out hover:-translate-y-1 hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 sm:p-[26px]"
                style={{ boxShadow: "0 12px 32px rgba(0,0,0,0.08)" }}
              >
                <span className="mb-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f3f6fa] text-slate-600 transition-opacity duration-200 group-hover:opacity-[0.85] dark:bg-slate-700 dark:text-slate-300" aria-hidden>
                  <IconSvg path={item.icon} />
                </span>
                <h3 className="text-[22px] font-semibold tracking-tight text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-[1.7] text-[#6b7280] dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </CardGrid>
        </div>
      </section>

      {/* Section 4: Procurement Assurance Framework */}
      <section className="py-[120px]" aria-labelledby="assurance-framework-title">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <h2 id="assurance-framework-title" className="text-center text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            Procurement Assurance Framework
          </h2>
          <CardGrid columns={4} gap="lg" className="mt-14 gap-[30px]! sm:mt-16">
            {ASSURANCE_FRAMEWORK_ITEMS.map((item) => (
              <div
                key={item.title}
                className="group flex h-full flex-col rounded-[12px] border border-slate-200/80 bg-white p-[22px] transition-all duration-[0.25s] ease-out hover:-translate-y-1 hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 sm:p-7"
                style={{ boxShadow: "0 12px 32px rgba(0,0,0,0.08)" }}
              >
                <span className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#f5f7fb] text-slate-600 transition-opacity duration-200 group-hover:opacity-[0.85] dark:bg-slate-700 dark:text-slate-300" aria-hidden>
                  <IconSvg path={item.icon} />
                </span>
                <h3 className="text-[22px] font-semibold tracking-tight text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-[1.7] text-[#6b7280] dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </CardGrid>
        </div>
      </section>

      {/* Section 5: Compliance Trust Strip */}
      <section
        className="border-y border-slate-200 bg-[#f7f9fc] py-[60px] dark:border-slate-800 dark:bg-slate-900/40"
        aria-label="Compliance and procurement capabilities"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-10 lg:gap-10">
            {TRUST_ITEMS.map((item) => (
              <div key={item.label} className="group flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-4 sm:text-left">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/80 text-slate-600 shadow-sm dark:bg-slate-700 dark:text-slate-300 [&_svg]:h-6 [&_svg]:w-6" aria-hidden>
                  <TrustIcon path={item.icon} />
                </span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Final CTA */}
      <CTASection
        title="Need Compliance Documentation for Your Tender?"
        description="Upload compliance questions or procurement documentation requirements and our team will respond with structured compliance documentation."
        primaryAction={{ label: "Upload Compliance Questions", href: "/contact#upload" }}
        secondaryAction={{ label: "Book Procurement Call", href: "/book" }}
        variant="gradient"
        size="large"
        className="py-[160px]! bg-[linear-gradient(90deg,#061a33,#0c2c59)]!"
      />
    </>
  );
}

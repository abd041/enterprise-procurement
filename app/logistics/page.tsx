import type { Metadata } from "next";
import { CTASection, CardGrid, HeroSection } from "@/components";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Logistics & Deployment | UK + EU Multi-Site Rollouts",
  description:
    "Nationwide logistics and multi-site deployment governance across UK and Western Europe including Germany. Staging, scheduling, asset tracking and reporting.",
  path: "/logistics",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920&q=85";

const PACK_ITEMS = [
  {
    title: "Governance Pack",
    description: "Governance model, roles, RACI and mobilisation approach for rollouts.",
    icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3",
    buttonLabel: "Request Supplier Information",
  },
  {
    title: "Reporting Samples",
    description: "Example dashboards, status cadence and tender-ready reporting outputs.",
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
    buttonLabel: "Request Supplier Information",
  },
  {
    title: "SLA Options Pack",
    description: "SLA options, escalation paths and service continuity support structures.",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
    buttonLabel: "Request Supplier Information",
  },
  {
    title: "Compliance Pack",
    description: "Compliance documentation templates and procurement assurance responses.",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    buttonLabel: "Request Supplier Information",
  },
] as const;

const REPORTING_ITEMS = [
  {
    title: "Asset Lists",
    description: "Asset lists aligned to rollout phases, sites and acceptance checkpoints.",
    icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
  {
    title: "Proof of Delivery (POD)",
    description: "Delivery proof, chain-of-custody and site-by-site delivery confirmation.",
    icon: "M3 7h2l2 10h10l2-10h2M9 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z",
  },
  {
    title: "Acceptance Sign-Off",
    description: "Acceptance and sign-off evidence aligned to procurement governance.",
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
  },
  {
    title: "Deployment Dashboards",
    description: "Dashboard visibility across sites, milestones, exceptions and completion.",
    icon: "M3 3v18h18M7 15v-6m4 6V6m4 9v-4m4 4V8",
  },
  {
    title: "Issue Logs",
    description: "Governed issue logs with owners, actions and remediation tracking.",
    icon: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Closure Evidence",
    description: "Completion evidence and handover packs for audit-friendly closure.",
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
] as const;

const GOVERNANCE_ITEMS = [
  {
    title: "Rollout Sequencing",
    description: "Sequenced site rollout planning with clear dependencies and checkpoints.",
    icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
  {
    title: "Exception Handling",
    description: "Defined exception handling paths for delivery, access and scheduling issues.",
    icon: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Escalation Paths",
    description: "Tender-ready escalation paths aligned to SLA options and service continuity.",
    icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  },
  {
    title: "Completion Evidence",
    description: "Completion packs with POD, acceptance and closure evidence per site.",
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Audit-Friendly Reporting Cadence",
    description: "Consistent reporting cadence and governance artefacts for procurement review.",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
] as const;

const TRUST_ITEMS = [
  { label: "Commercial & Proposal Management", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { label: "Deployment Governance", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" },
  { label: "Supply Chain Assurance", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { label: "Service Desk", icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" },
  { label: "Compliance Documentation", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
] as const;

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

export default function LogisticsPage() {
  return (
    <>
      {/* Section 1: Hero */}
      <HeroSection
        title="UK + Western Europe Logistics and Multi-Site Deployment Governance"
        subtitle="Nationwide deployment coordination supporting enterprise IT rollouts across the UK and Western Europe with structured logistics governance, scheduling control and reporting transparency."
        primaryAction={{ label: "Plan a Multi-Site Rollout", href: "/book" }}
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="logistics"
      />

      {/* Section 2: Request Deployment Governance Packs */}
      <section className="py-[120px]" aria-labelledby="packs-title">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="packs-title" className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
              Request Deployment Governance Packs
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#6b7280] dark:text-slate-400 sm:text-lg">
              Request sample packs to support rollout governance, reporting transparency and procurement assurance.
            </p>
          </div>
          <CardGrid columns={4} gap="lg" className="mt-14 gap-8 sm:mt-16 lg:grid-cols-4">
            {PACK_ITEMS.map((item) => (
              <div
                key={item.title}
                className="group flex h-full min-h-[160px] flex-col rounded-[12px] border border-slate-200/80 bg-white p-[22px] transition-all duration-[0.25s] ease-out hover:-translate-y-1.5 hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 sm:p-[30px]"
                style={{ boxShadow: "0 14px 36px rgba(0,0,0,0.08)" }}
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
                <div className="mt-6">
                  <button
                    type="button"
                    className="inline-flex w-full justify-center rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 dark:focus-visible:outline-white"
                  >
                    {item.buttonLabel}
                  </button>
                </div>
              </div>
            ))}
          </CardGrid>
        </div>
      </section>

      {/* Section 3: Deployment Reporting */}
      <section className="py-[120px] bg-slate-50 dark:bg-slate-900/30" aria-labelledby="reporting-title">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="reporting-title" className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
              Reporting Procurement Teams Need
            </h2>
          </div>
          <CardGrid columns={3} gap="lg" className="mt-14 gap-7 sm:mt-16">
            {REPORTING_ITEMS.map((item) => (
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

      {/* Section 4: Rollout Governance */}
      <section className="py-[120px]" aria-labelledby="governance-title">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="governance-title" className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
              Rollout Governance and Execution Control
            </h2>
          </div>
          <CardGrid columns={3} gap="lg" className="mt-14 gap-[30px]! sm:mt-16">
            {GOVERNANCE_ITEMS.map((item) => (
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

      {/* Section 5: Deployment Operations Strip */} 
      <section
        className="border-y border-slate-200 bg-[#f7f9fc] py-[60px] dark:border-slate-800 dark:bg-slate-900/40"
        aria-label="Deployment operations and capabilities"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-10 lg:gap-10">
            {TRUST_ITEMS.map((item) => (
              <div key={item.label} className="group flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-4 sm:text-left">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/80 text-slate-600 shadow-sm dark:bg-slate-700 dark:text-slate-300 [&_svg]:h-6 [&_svg]:w-6" aria-hidden>
                  <TrustIcon path={item.icon} />
                </span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Final CTA */}
      <CTASection
        title="Ready to Coordinate Your Deployment?"
        description="Upload rollout requirements and our procurement and deployment teams will review logistics planning, scheduling and reporting structure."
        primaryAction={{ label: "Upload Deployment Requirements", href: "/contact#upload" }}
        secondaryAction={{ label: "Book Procurement Call", href: "/book" }}
        variant="gradient"
        size="large"
        className="py-[160px]! bg-[linear-gradient(90deg,#061a33,#0c2c59)]!"
      />
    </>
  );
}

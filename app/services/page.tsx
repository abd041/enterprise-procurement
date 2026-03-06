import type { Metadata } from "next";
import Image from "next/image";
import { HeroSection, CTASection, CardGrid, ProcurementPacksPanel } from "@/components";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Supply, Install & Support | Enterprise IT + DC Services",
  description:
    "Single accountable partner for supply, install coordination and long-term support. SLAs, escalation paths, reporting and lifecycle options for tenders.",
  path: "/services",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&q=85";

const SERVICE_CARD_STYLE =
  "group flex h-full min-h-[150px] flex-col rounded-[12px] border border-slate-200/80 bg-white p-[22px] transition-all duration-[0.25s] ease-out hover:-translate-y-1 hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 sm:p-7";
const SERVICE_CARD_SHADOW = { boxShadow: "0 12px 32px rgba(0,0,0,0.08)" };

const SERVICE_OPTIONS = [
  { title: "Deployment Governance", description: "Structured deployment and rollout governance for multi-site programmes.", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" },
  { title: "Install Coordination (Scope-Based)", description: "Scope-based installation coordination and acceptance support.", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" },
  { title: "Warranty Uplifts", description: "Extended warranty and support uplift options.", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  { title: "Spares Strategy", description: "Spares and continuity strategy for critical infrastructure.", icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" },
  { title: "Incident Triage", description: "Structured incident triage and prioritisation.", icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" },
  { title: "Vendor Management", description: "Vendor and supplier management coordination.", icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
  { title: "Named Service Manager Option", description: "Dedicated named service manager for key accounts.", icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
];

const SLA_FEATURES = [
  "Response and resolution targets",
  "Priority-based incident management",
  "Escalation paths",
  "Reporting cadence",
  "Maintenance windows",
];

const GOVERNANCE_ITEMS = [
  { title: "Incident Workflows", description: "Defined incident handling and workflow governance.", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4H9m0 0h3" },
  { title: "Escalation Model", description: "Clear escalation paths and ownership.", icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" },
  { title: "Reporting Samples", description: "Tender-ready reporting and status samples.", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
  { title: "Change Control", description: "Structured change control and approval.", icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" },
  { title: "RMA Governance", description: "Return and replacement process governance.", icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" },
  { title: "Lifecycle Reporting", description: "Asset and lifecycle reporting for contracts.", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
];

const TRUST_ITEMS = [
  { label: "Bid Office", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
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
    <svg className="h-6 w-6 transition-opacity duration-200 group-hover:opacity-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
  );
}

export default function ServicesPage() {
  return (
    <>
      <HeroSection
        title="Single Accountable Partner: Supply + Install Coordination + Long-Term Support"
        subtitle="Enterprise delivery model covering supply, installation coordination and structured service operations."
        primaryAction={{ label: "Request Service Model Proposal", href: "/contact#upload" }}
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="software"
      />

      {/* Section 2: Request Packs Panel */}
      <ProcurementPacksPanel
        title="Request Procurement Assurance Packs"
        description="Request sample packs to support your service and procurement assurance requirements."
        className="rounded-none! border-x-0"
        variant="refined"
      />

      {/* Section 3: Service Options */}
      <section className="py-[120px]" aria-labelledby="service-options-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 id="service-options-title" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            Service Options (Tender-Aligned)
          </h2>
          <CardGrid columns={4} gap="lg" className="mt-14 gap-7! sm:mt-16">
            {SERVICE_OPTIONS.map((item) => (
              <div key={item.title} className={SERVICE_CARD_STYLE} style={SERVICE_CARD_SHADOW}>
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

      {/* Section 4: SLA Ready Support Structure */}
      <section className="py-[120px] bg-slate-50 dark:bg-slate-900/30" aria-labelledby="sla-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div className="relative h-[280px] overflow-hidden rounded-[14px] bg-slate-200 dark:bg-slate-800 sm:h-[320px]" style={{ boxShadow: "0 14px 36px rgba(0,0,0,0.15)" }}>
              <Image
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2 id="sla-title" className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
                SLA-Ready Support Structure
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-slate-600 dark:text-slate-400">
                Enterprise IT programmes require defined service levels, escalation paths and operational reporting to support procurement governance.
              </p>
              <ul className="mt-6 space-y-4" role="list">
                {SLA_FEATURES.map((feature, i) => (
                  <li key={i} className="flex gap-3 text-base leading-[1.7] text-slate-600 dark:text-slate-400">
                    <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#2563eb]/15 ring-1 ring-[#2563eb]/30 dark:bg-blue-400/10 dark:ring-blue-400/30" aria-hidden />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Service Operations Governance */}
      <section className="py-[120px]" aria-labelledby="governance-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 id="governance-title" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            Service Operations Governance
          </h2>
          <CardGrid columns={3} gap="lg" className="mt-14 gap-[30px]! sm:mt-16">
            {GOVERNANCE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="group flex h-full flex-col rounded-[12px] border border-slate-200/80 bg-white p-[22px] transition-all duration-[0.25s] ease-out hover:-translate-y-1 hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 sm:p-7"
                style={{ boxShadow: "0 12px 32px rgba(0,0,0,0.08)" }}
              >
                <span className="mb-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f3f6fa] text-slate-600 transition-opacity duration-200 group-hover:opacity-[0.85] dark:bg-slate-700 dark:text-slate-300" aria-hidden>
                  <IconSvg path={item.icon} />
                </span>
                <h3 className="text-[22px] font-semibold tracking-tight text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-[1.7] text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </CardGrid>
        </div>
      </section>

      {/* Section 6: Procurement Trust Strip */}
      <section
        className="border-y border-slate-200 bg-[#f7f9fc] py-[60px] dark:border-slate-800 dark:bg-slate-900/40"
        aria-label="Procurement assurance and capabilities"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-10">
            {TRUST_ITEMS.map((item) => (
              <div
                key={item.label}
                className="group flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-4 sm:text-left"
              >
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

      {/* Section 7: Final CTA */}
      <CTASection
        title="Upload Your Support Requirements for Review"
        description="Our procurement and service delivery teams review support requirements and provide structured service models aligned to enterprise tenders."
        primaryAction={{ label: "Upload Support Requirements", href: "/contact#upload" }}
        secondaryAction={{ label: "Book Procurement Call", href: "/book" }}
        variant="gradient"
        size="large"
        className="py-[160px]!"
      />
    </>
  );
}

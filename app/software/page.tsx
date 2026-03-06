import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeroSection, CTASection, CardGrid } from "@/components";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Software & Licensing | Enterprise Procurement & Optimisation",
  description:
    "Software licensing and subscriptions for enterprise procurement. Optimisation, renewal consolidation, tender-ready schedules and support options.",
  path: "/software",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=85";

const CARD_SHADOW_CAPABILITIES = { boxShadow: "0 12px 32px rgba(0,0,0,0.08)" };
const CARD_SHADOW_SOFT = { boxShadow: "0 12px 30px rgba(0,0,0,0.06)" };

const CAPABILITY_ITEMS = [
  {
    title: "Licensing Strategy",
    description: "Enterprise licensing strategy and vendor alignment.",
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  },
  {
    title: "Renewal Governance",
    description: "Centralised renewal tracking and consolidation.",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Cost Optimisation",
    description: "Licence optimisation and cost control strategies.",
    icon: "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z",
  },
  {
    title: "Compliance Assurance",
    description: "Vendor compliance and audit readiness.",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
];

const SOFTWARE_TYPES = [
  { title: "Microsoft Licensing", description: "Enterprise agreements, M365, Azure and on-premises licensing.", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { title: "Cloud Subscriptions", description: "SaaS and cloud subscription management and optimisation.", icon: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" },
  { title: "Security Platforms", description: "Security software and identity platform licensing.", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
  { title: "Backup & Disaster Recovery", description: "Backup, replication and DR software solutions.", icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" },
  { title: "Monitoring Platforms", description: "Infrastructure and application monitoring tools.", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
  { title: "IT Service Management (ITSM)", description: "Service desk and ITSM platform licensing.", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  { title: "Collaboration Platforms", description: "Collaboration, messaging and productivity tools.", icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" },
  { title: "Endpoint Management Tools", description: "Endpoint security and device management licensing.", icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
];

const GOVERNANCE_FEATURES = [
  "Tender-ready commercial schedules",
  "Vendor licensing alignment",
  "Renewal consolidation and forecasting",
  "Compliance documentation",
  "Audit-ready licensing reports",
];

const TRUST_ITEMS = [
  { label: "Bid Office", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { label: "Vendor Governance", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" },
  { label: "Renewal Management", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  { label: "Compliance Documentation", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
  { label: "Service Desk Support", icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" },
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

export default function SoftwarePage() {
  return (
    <>
      <HeroSection
        title="Enterprise Software Procurement with Cost Control and Compliance"
        subtitle="Licensing schedules, renewal governance, optimisation and tender-ready commercial packs."
        primaryAction={{ label: "Request Licensing Review", href: "/contact#upload" }}
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="software"
      />

      {/* Section 2: Software Procurement Capabilities */}
      <section className="py-[120px]" aria-labelledby="capabilities-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 id="capabilities-title" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            Software Procurement & Licensing Support
          </h2>
          <CardGrid columns={4} gap="lg" className="mt-14 gap-8! sm:mt-16">
            {CAPABILITY_ITEMS.map((item) => (
              <div
                key={item.title}
                className="group flex h-full flex-col rounded-[12px] border border-slate-200/80 bg-white p-[22px] transition-all duration-[0.25s] ease-out hover:-translate-y-1.5 hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 sm:p-[30px]"
                style={{ boxShadow: "0 14px 36px rgba(0,0,0,0.08)" }}
              >
                <span className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#f5f7fb] text-slate-600 transition-opacity duration-200 group-hover:opacity-90 dark:bg-slate-700 dark:text-slate-300" aria-hidden>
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

      {/* Section 3: Enterprise Software Types */}
      <section className="py-[120px] bg-slate-50 dark:bg-slate-900/30" aria-labelledby="software-types-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 id="software-types-title" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            Software and Subscriptions We Support
          </h2>
          <CardGrid columns={4} gap="lg" className="mt-14 gap-7! sm:mt-16">
            {SOFTWARE_TYPES.map((item) => (
              <div
                key={item.title}
                className="group flex min-h-[140px] h-full flex-col rounded-[12px] border border-slate-200/80 bg-white p-[22px] transition-all duration-[0.25s] ease-out hover:-translate-y-1 hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 sm:p-7"
                style={{ boxShadow: "0 12px 32px rgba(0,0,0,0.08)" }}
              >
                <span className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#f5f7fb] text-slate-600 transition-opacity duration-200 group-hover:opacity-90 dark:bg-slate-700 dark:text-slate-300" aria-hidden>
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

      {/* Section 4: Licensing Governance */}
      <section className="py-[120px]" aria-labelledby="governance-title">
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
              <h2 id="governance-title" className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
                Licensing Governance for Procurement Teams
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-slate-600 dark:text-slate-400">
                Enterprise procurement teams require structured licensing schedules and renewal governance to manage large-scale environments and maintain compliance.
              </p>
              <ul className="mt-6 space-y-4" role="list">
                {GOVERNANCE_FEATURES.map((feature, i) => (
                  <li key={i} className="flex gap-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                    <span className="mt-0.5 h-[18px] w-[18px] shrink-0 rounded-full bg-[#2563eb]/15 ring-1 ring-[#2563eb]/30 dark:bg-blue-400/10 dark:ring-blue-400/30" aria-hidden />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Procurement Trust Strip */}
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
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/80 text-slate-600 shadow-sm dark:bg-slate-700 dark:text-slate-300" aria-hidden>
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
        title="Ready to Optimise Your Software Procurement?"
        description="Our procurement team reviews enterprise licensing requirements and provides structured commercial schedules aligned to tenders."
        primaryAction={{ label: "Request Licensing Review", href: "/contact#upload" }}
        secondaryAction={{ label: "Book Procurement Call", href: "/book" }}
        variant="gradient"
        size="large"
        className="py-[160px]!"
      />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTASection, CardGrid, ProcurementPacksPanel } from "@/components";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Tender & Framework Support | Bid Office for IT + Data Centre",
  description:
    "Bid office for IT and data centre tenders: compliance matrices, pricing schedules, mobilisation plans, governance packs and rapid response support.",
  path: "/tenders",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&q=85";

const ASSURANCE_ITEMS = [
  "Framework-ready packs on request",
  "Tender response governance model",
  "SLA options and escalation paths",
  "Reporting samples available",
  "UK + Germany delivery capability",
];

const TENDER_STEPS = [
  { number: 1, label: "Upload Tender Pack", icon: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" },
  { number: 2, label: "Bid Team Review", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" },
  { number: 3, label: "Response Plan in 4 Hours (Mon–Fri)", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
];

const RECEIVE_ITEMS = [
  { title: "Compliance Matrix", description: "Structured compliance mapping aligned to evaluation criteria and scoring.", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
  { title: "Method Statements Mapped to Scoring", description: "Method statements aligned to tender scoring and evaluation.", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" },
  { title: "Pricing Schedules", description: "Procurement-ready pricing schedules and commercial schedules.", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
  { title: "Mobilisation Plan", description: "Structured mobilisation and transition planning documentation.", icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
  { title: "SLA Options", description: "Service level options and escalation paths for tenders.", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  { title: "ESG and Supplier Assurance Documentation", description: "ESG and supplier assurance documentation for procurement.", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
];

const GOVERNANCE_ITEMS = [
  { title: "Mobilisation Planning", description: "Structured mobilisation and transition planning.", icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
  { title: "RAIDs Management", description: "Risks, assumptions, issues and dependencies governance.", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
  { title: "Change Control", description: "Structured change control and approval processes.", icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" },
  { title: "Acceptance Criteria", description: "Defined acceptance and handover criteria.", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
  { title: "Service Governance", description: "Service delivery and operational governance.", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  { title: "Reporting Samples", description: "Tender-ready reporting and status samples.", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
  { title: "Supply Chain Resilience", description: "Supply chain assurance and resilience documentation.", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { title: "Substitutions Governance", description: "Governed process for product and scope substitutions.", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
];

const TRUST_ITEMS = [
  { label: "Bid Office", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { label: "Deployment Governance", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" },
  { label: "Supply Chain Assurance", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { label: "Service Desk", icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" },
  { label: "Compliance Documentation", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
];

const CARD_STYLE =
  "group flex h-full flex-col rounded-[12px] border border-slate-200/80 bg-white p-[22px] transition-all duration-[0.25s] ease-out hover:-translate-y-1 hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 sm:p-7";
const CARD_SHADOW = { boxShadow: "0 12px 32px rgba(0,0,0,0.08)" };
const GOVERNANCE_CARD_STYLE =
  "group flex h-full flex-col rounded-[12px] border border-slate-200/80 bg-white p-[22px] transition-all duration-[0.25s] ease-out hover:-translate-y-1 hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 sm:p-[26px]";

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

export default function TendersPage() {
  return (
    <>
      {/* Section 1: Hero with Procurement Assurance sidebar */}
      <section
        className="relative bg-[#061a33] py-20 sm:py-24 lg:py-[180px]"
        aria-labelledby="tenders-hero-title"
      >
        <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden>
          <Image
            src={HERO_BACKGROUND}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 opacity-95"
            style={{ background: "linear-gradient(90deg, #061a33, #061a33cc)" }}
            aria-hidden
          />
        </div>
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr,320px] lg:items-center lg:gap-16">
            <div className="text-center lg:text-left">
              <h1
                id="tenders-hero-title"
                className="text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[60px]"
              >
                Bid Management Office: Tender Responses That Score and Win
              </h1>
              <p className="mt-6 text-base text-slate-200 sm:text-lg lg:text-xl">
                Enterprise bid office supporting IT and data centre tenders with structured governance, compliance documentation and procurement-ready schedules.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
                <Link
                  href="/contact#upload"
                  className="inline-flex rounded-xl bg-white px-[22px] py-3.5 text-base font-semibold text-slate-900 shadow-lg transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-lg"
                >
                  Submit Tender Pack (Secure Upload)
                </Link>
              </div>
              <p className="mt-6 text-sm text-slate-300">
                Deadline approaching? Emergency tender support available.
              </p>
            </div>
            <div
              className="rounded-[12px] border border-slate-200/80 bg-white p-7 dark:border-slate-700 dark:bg-slate-900/80"
              style={{ boxShadow: "0 12px 32px rgba(0,0,0,0.12)" }}
            >
              <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[22px]">
                Procurement Assurance
              </h2>
              <ul className="mt-5 space-y-3" role="list">
                {ASSURANCE_ITEMS.map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-[1.6] text-slate-600 dark:text-slate-300 sm:text-base">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: How Tender Support Works */}
      <section className="py-[120px] bg-slate-50 dark:bg-slate-900/30" aria-labelledby="tender-process-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="tender-process-title" className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
              How Tender Support Works
            </h2>
          </div>
          <div className="mt-14 sm:mt-16">
            <ol className="flex flex-col gap-12 sm:flex-row sm:items-flex-start sm:gap-10 lg:gap-16" aria-label="Tender support process steps">
              {TENDER_STEPS.map((step, index) => (
                <li key={step.number} className="relative flex flex-1 flex-col items-center" aria-label={`Step ${step.number}: ${step.label}`}>
                  <div className="flex w-full items-center">
                    {index > 0 && <span className="hidden h-0.5 flex-1 bg-slate-200 dark:bg-slate-700 sm:block" aria-hidden />}
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-slate-900 bg-white text-lg font-bold text-slate-900 dark:border-white dark:bg-slate-900 dark:text-white sm:h-16 sm:w-16 sm:text-xl" aria-hidden>
                      {step.number}
                    </span>
                    {index < TENDER_STEPS.length - 1 && <span className="hidden h-0.5 flex-1 bg-slate-200 dark:bg-slate-700 sm:block" aria-hidden />}
                  </div>
                  <div className="mt-8 w-full sm:mt-10">
                    <div className="flex flex-col rounded-[12px] border border-slate-200/80 bg-white p-7 transition-all duration-[0.25s] ease-out hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900/50" style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }}>
                      <span className="mb-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300" aria-hidden>
                        <IconSvg path={step.icon} />
                      </span>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{step.label}</h3>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Section 3: Request Packs Panel */}
      <ProcurementPacksPanel
        title="Request Procurement Assurance Packs"
        description="Request sample packs to support your tender and procurement assurance requirements."
        className="rounded-none! border-x-0"
        variant="refined"
      />

      {/* Section 4: What Procurement Teams Receive */}
      <section className="py-[120px]" aria-labelledby="receive-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 id="receive-title" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            What Procurement Teams Receive
          </h2>
          <CardGrid columns={3} gap="lg" className="mt-14 gap-8! sm:mt-16">
            {RECEIVE_ITEMS.map((item) => (
              <div key={item.title} className={CARD_STYLE} style={CARD_SHADOW}>
                <span className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#f4f7fb] text-slate-600 transition-opacity duration-200 group-hover:opacity-90 dark:bg-slate-700 dark:text-slate-300" aria-hidden>
                  <IconSvg path={item.icon} />
                </span>
                <h3 className="text-[22px] font-semibold tracking-tight text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-base leading-[1.7] text-slate-600 dark:text-slate-400">{item.description}</p>
              </div>
            ))}
          </CardGrid>
        </div>
      </section>

      {/* Section 5: Tender Delivery Governance */}
      <section className="py-[120px] bg-slate-50 dark:bg-slate-900/30" aria-labelledby="governance-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 id="governance-title" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            Tender Delivery Governance
          </h2>
          <CardGrid columns={3} gap="lg" className="mt-14 gap-8! sm:mt-16">
            {GOVERNANCE_ITEMS.map((item) => (
              <div key={item.title} className={GOVERNANCE_CARD_STYLE} style={CARD_SHADOW}>
                <span className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#f4f7fb] text-slate-600 transition-opacity duration-200 group-hover:opacity-90 dark:bg-slate-700 dark:text-slate-300" aria-hidden>
                  <IconSvg path={item.icon} />
                </span>
                <h3 className="text-[22px] font-semibold tracking-tight text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-base leading-[1.7] text-slate-600 dark:text-slate-400">{item.description}</p>
              </div>
            ))}
          </CardGrid>
        </div>
      </section>

      {/* Section 6: Procurement Trust Strip */}
      <section className="border-y border-slate-200 bg-[#f7f9fc] py-[60px] dark:border-slate-800 dark:bg-slate-900/40" aria-label="Procurement assurance and capabilities">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-10">
            {TRUST_ITEMS.map((item) => (
              <div key={item.label} className="group flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-4 sm:text-left">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/80 text-slate-600 shadow-sm dark:bg-slate-700 dark:text-slate-300" aria-hidden>
                  <TrustIcon path={item.icon} />
                </span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Final CTA */}
      <CTASection
        title="Need Rapid Tender Support?"
        description="Our bid office supports urgent IT and data centre tenders with structured response planning and procurement-ready documentation."
        primaryAction={{ label: "Submit Tender Pack", href: "/contact#upload" }}
        secondaryAction={{ label: "Book Emergency Tender Call", href: "/book" }}
        variant="gradient"
        size="large"
        className="py-[160px]!"
      />
    </>
  );
}

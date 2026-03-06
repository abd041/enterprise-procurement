import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeroSection, CTASection, CardGrid, ProcurementPacksPanel } from "@/components";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Data Centre Supplier | Servers, Storage, Network & Power",
  description:
    "Data centre procurement for large tenders: servers, storage, networking, racks, PDUs, UPS and optics. Supply, install coordination and support.",
  path: "/data-centre",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=1920&q=85";

const CARD_STYLE =
  "group flex h-full flex-col rounded-[12px] border border-slate-200/80 bg-white p-[22px] transition-all duration-[0.25s] ease-out hover:-translate-y-1.5 hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 sm:p-[26px]";
const CARD_SHADOW = { boxShadow: "0 14px 36px rgba(0,0,0,0.08)" };
const CARD_SHADOW_SOFT = { boxShadow: "0 12px 30px rgba(0,0,0,0.06)" };

const DC_SUPPLY_ITEMS = [
  { title: "Compute", description: "Servers and compute nodes for virtualisation and workloads.", icon: "M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" },
  { title: "Storage", description: "SAN, NAS and storage arrays for enterprise data.", icon: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" },
  { title: "Networking", description: "Switches, routers and network infrastructure.", icon: "M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" },
  { title: "Security", description: "Security appliances and secure access solutions.", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
  { title: "Racks", description: "Server racks and cabinet solutions.", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" },
  { title: "PDUs", description: "Power distribution units and metering.", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
  { title: "UPS", description: "Uninterruptible power supply systems.", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
  { title: "ATS", description: "Automatic transfer switches for resilience.", icon: "M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
  { title: "KVM", description: "KVM and out-of-band management.", icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
  { title: "Optics / Transceivers", description: "Fibre and copper transceivers, cables.", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
  { title: "Structured Cabling Coordination", description: "Cabling design and install coordination.", icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" },
];

const INSTALL_ITEMS = [
  { title: "Rack / stack coordination", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" },
  { title: "Cabling coordination", icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" },
  { title: "Acceptance testing", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
  { title: "Cutover scheduling support", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  { title: "Handover packs", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
];

const GOVERNANCE_ITEMS = [
  { title: "BOM governance", description: "Structured bill-of-materials control and sign-off.", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { title: "Substitutions approvals", description: "Governed process for any product substitutions.", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
  { title: "Lead-time mitigation", description: "Visibility and planning for supply lead times.", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  { title: "Technical schedules", description: "Tender-aligned technical documentation.", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" },
  { title: "SLA options", description: "Service level options for support and availability.", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  { title: "RMA governance", description: "Return and replacement process governance.", icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" },
  { title: "Lifecycle reporting", description: "Asset and lifecycle reporting for contracts.", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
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
    <svg className="h-[26px] w-[26px] transition-opacity duration-200 group-hover:opacity-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
  );
}

export default function DataCentrePage() {
  return (
    <>
      <HeroSection
        title="Data Centre Procurement, Supply, Install Coordination and Long-Term Support"
        subtitle="Enterprise data centre supply and deployment governance for large infrastructure tenders."
        primaryAction={{ label: "Book Data Centre Tender Review", href: "/book" }}
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="hardware"
        trustItems={["Deadline approaching? Emergency tender support available."]}
      />

      {/* Section 2: Request Procurement Assurance Packs */}
      <ProcurementPacksPanel
        title="Request Procurement Assurance Packs"
        description="Request sample packs to support your data centre tender and procurement assurance requirements."
        className="rounded-none! border-x-0"
      />

      {/* Section 3: What We Supply */}
      <section className="py-[120px]" aria-labelledby="dc-supply-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 id="dc-supply-title" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            What We Supply
          </h2>
          <CardGrid columns={4} gap="lg" className="mt-14 gap-8! sm:mt-16">
            {DC_SUPPLY_ITEMS.map((item) => (
              <div key={item.title} className={CARD_STYLE} style={CARD_SHADOW}>
                <span className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#f4f7fb] text-slate-600 transition-opacity duration-200 group-hover:opacity-90 dark:bg-slate-700 dark:text-slate-300" aria-hidden>
                  <IconSvg path={item.icon} />
                </span>
                <h3 className="text-[22px] font-semibold tracking-tight text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-base leading-[1.7] text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </CardGrid>
          <div className="mt-12 flex justify-center sm:mt-14">
            <Link
              href="/contact#upload"
              className="inline-flex items-center rounded-xl border-2 border-slate-900 bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:border-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 dark:focus-visible:outline-white"
            >
              Request DC BOM Validation
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4: Install and Cutover Support */}
      <section className="py-[120px] bg-slate-50 dark:bg-slate-900/30" aria-labelledby="install-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 id="install-title" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            Install and Cutover Support (Scope-Based)
          </h2>
          <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center sm:mt-16">
            <div className="relative h-[280px] overflow-hidden rounded-[16px] bg-slate-200 dark:bg-slate-800 sm:h-[320px]" style={{ boxShadow: "0 12px 30px rgba(0,0,0,0.12)" }}>
              <Image
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <ul className="space-y-5" role="list">
                {INSTALL_ITEMS.map((item) => (
                  <li key={item.title} className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-slate-600 shadow-sm dark:bg-slate-800 dark:text-slate-300" aria-hidden>
                      <IconSvg path={item.icon} />
                    </span>
                    <span className="text-base font-medium leading-relaxed text-slate-900 dark:text-white">{item.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Infrastructure Governance */}
      <section className="py-[120px]" aria-labelledby="governance-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 id="governance-title" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            Infrastructure Governance for Tenders
          </h2>
          <CardGrid columns={3} gap="lg" className="mt-14 gap-8! sm:mt-16">
            {GOVERNANCE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="group flex h-full flex-col rounded-[12px] border border-slate-200/80 bg-white p-[22px] transition-all duration-[0.25s] ease-out hover:-translate-y-1.5 hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 sm:p-[26px]"
                style={CARD_SHADOW_SOFT}
              >
                <span className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#f4f7fb] text-slate-600 transition-opacity duration-200 group-hover:opacity-90 dark:bg-slate-700 dark:text-slate-300" aria-hidden>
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
          <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:flex-wrap sm:gap-x-14 sm:gap-y-10 lg:gap-x-20">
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

      {/* Section 7: Final CTA */}
      <CTASection
        title="Upload DC Tender Pack for Rapid Review"
        description="Our bid office reviews infrastructure BOMs and tender documentation within 4 business hours."
        primaryAction={{ label: "Upload DC Tender Pack", href: "/contact#upload" }}
        secondaryAction={{ label: "Book Procurement Call", href: "/book" }}
        variant="gradient"
        size="large"
        className="py-[160px]!"
      />
    </>
  );
}

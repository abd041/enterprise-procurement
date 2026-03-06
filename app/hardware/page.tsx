import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeroSection, CTASection, CardGrid } from "@/components";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Enterprise IT Hardware Supplier | Devices, Infra & Rollouts",
  description:
    "Enterprise laptops, desktops, servers, networking and peripherals with staging, asset tagging and multi-site rollout governance for UK + EU tenders.",
  path: "/hardware",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=85";

const CARD_STYLE =
  "group flex h-full flex-col rounded-[12px] border border-slate-200/80 bg-white p-[22px] transition-all duration-[0.25s] ease-out hover:-translate-y-1.5 hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 sm:p-[30px]";
const CARD_SHADOW = { boxShadow: "0 14px 36px rgba(0,0,0,0.08)" };
const CARD_SHADOW_SOFT = { boxShadow: "0 12px 30px rgba(0,0,0,0.06)" };

const HARDWARE_ITEMS = [
  {
    title: "Business Laptops",
    description: "Enterprise-grade laptops for secure, mobile workforce deployment.",
    icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    title: "Desktops",
    description: "Workstation and desktop solutions for office and fixed-desk environments.",
    icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    title: "Workstations",
    description: "High-performance workstations for design, engineering and specialist roles.",
    icon: "M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01",
  },
  {
    title: "Monitors",
    description: "Displays and multi-monitor setups for productivity and collaboration.",
    icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    title: "Peripherals",
    description: "Keyboards, mice, docking stations and accessories for complete setups.",
    icon: "M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122",
  },
  {
    title: "Servers",
    description: "Server hardware and rack solutions for data centre and edge deployment.",
    icon: "M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01",
  },
  {
    title: "Networking Equipment",
    description: "Switches, routers and network infrastructure for enterprise connectivity.",
    icon: "M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0",
  },
  {
    title: "Wi-Fi Infrastructure",
    description: "Access points, controllers and wireless LAN for campus and building coverage.",
    icon: "M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01",
  },
  {
    title: "Spares Options",
    description: "Spare parts and warranty extensions for continuity and risk mitigation.",
    icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
  },
];

const DEPLOYMENT_ITEMS = [
  { title: "Staging Coordination", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" },
  { title: "Asset Tagging", icon: "M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7a2 2 0 010-2.828l7-7A1.994 1.994 0 0112 3h5" },
  { title: "Deployment Sequencing", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" },
  { title: "Acceptance Reporting", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { title: "Remediation Workflow", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
];

const COMMERCIAL_ITEMS = [
  {
    title: "Pricing schedules aligned to evaluation templates",
    description: "Commercial schedules formatted to match tender and framework evaluation requirements.",
    icon: "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z",
  },
  {
    title: "Clear lead-time visibility",
    description: "Transparent delivery windows and availability to support project planning.",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Substitutions governance",
    description: "Controlled process for any product substitutions with full documentation.",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
  {
    title: "Transparent assumptions",
    description: "Clear basis for pricing and scope so evaluators can assess fairly.",
    icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
];

const TRUST_ITEMS = [
  { label: "Bid Office", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { label: "Deployment Governance", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" },
  { label: "Supply Chain Assurance", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { label: "Service Desk", icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" },
  { label: "Compliance Documentation", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
];

function FeatureIcon({ path, size = "default" }: { path: string; size?: "default" | "sm" }) {
  const sizeClass = size === "sm" ? "h-5 w-5" : "h-[22px] w-[22px]";
  return (
    <svg className={`shrink-0 ${sizeClass}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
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

export default function HardwarePage() {
  return (
    <>
      <HeroSection
        title="Enterprise IT Hardware Procurement with Multi-Site Rollout Governance"
        subtitle="Enterprise hardware supply designed for large procurement programmes with structured rollout governance and delivery assurance."
        primaryAction={{ label: "Request Hardware BOM Review", href: "/contact#upload" }}
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="hardware"
      />

      {/* Section 2: What We Supply */}
      <section className="py-[120px]" aria-labelledby="what-we-supply-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 id="what-we-supply-title" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            What We Supply
          </h2>
          <CardGrid columns={3} gap="lg" className="mt-14 gap-8! sm:mt-16">
            {HARDWARE_ITEMS.map((item) => (
              <div key={item.title} className={CARD_STYLE} style={CARD_SHADOW}>
                <div className="flex flex-col gap-4">
                  <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[10px] bg-[#f4f7fb] text-slate-600 transition-opacity duration-200 group-hover:opacity-90 dark:bg-slate-700 dark:text-slate-300" aria-hidden>
                    <FeatureIcon path={item.icon} />
                  </span>
                  <h3 className="text-[22px] font-semibold tracking-tight text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-base leading-[1.7] text-[#6b7280] dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </CardGrid>
        </div>
      </section>

      {/* Section 3: Deployment-Ready Options */}
      <section className="py-[120px] bg-slate-50 dark:bg-slate-900/30" aria-labelledby="deployment-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 id="deployment-title" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            Deployment-Ready Options
          </h2>
          <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center sm:mt-16">
            <div className="relative h-[280px] overflow-hidden rounded-[16px] bg-slate-200 dark:bg-slate-800 sm:h-[320px]" style={{ boxShadow: "0 12px 30px rgba(0,0,0,0.12)" }}>
              <Image
                src="https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=800&q=80"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <ul className="space-y-[14px]" role="list">
                {DEPLOYMENT_ITEMS.map((item) => (
                  <li key={item.title} className="flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#2563eb] shadow-sm dark:bg-slate-800 dark:text-blue-400" aria-hidden>
                      <FeatureIcon path={item.icon} size="sm" />
                    </span>
                    <span className="text-base font-medium leading-relaxed text-slate-900 dark:text-white">{item.title}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact#upload"
                className="mt-8 inline-flex items-center rounded-xl border-2 border-slate-900 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:border-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 dark:focus-visible:outline-white"
              >
                Request Deployment Reporting Samples
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Tender-Friendly Commercials */}
      <section className="py-[120px]" aria-labelledby="commercials-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 id="commercials-title" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            Tender-Friendly Commercials
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Procurement-compatible commercial structures for evaluation and contract award.
          </p>
          <CardGrid columns={2} gap="lg" className="mt-14 gap-7! sm:mt-16">
            {COMMERCIAL_ITEMS.map((item) => (
              <div
                key={item.title}
                className="group flex min-h-[130px] flex-col rounded-[12px] border border-slate-200/80 bg-white p-[22px] transition-all duration-[0.25s] ease-out hover:-translate-y-1 hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 sm:p-[26px]"
                style={CARD_SHADOW_SOFT}
              >
                <span className="mb-4 flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[10px] bg-[#f4f7fb] text-slate-600 transition-opacity duration-200 group-hover:opacity-90 dark:bg-slate-700 dark:text-slate-300" aria-hidden>
                  <FeatureIcon path={item.icon} />
                </span>
                <h3 className="text-[22px] font-semibold tracking-tight text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-base leading-[1.7] text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </CardGrid>
        </div>
      </section>

      {/* Section 5: Procurement Assurance Strip */}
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

      {/* Section 6: Final CTA */}
      <CTASection
        title="Submit Tender Documents for Hardware Procurement"
        description="Our bid office reviews hardware BOMs and procurement requirements within 4 business hours."
        primaryAction={{ label: "Submit Tender Documents", href: "/contact#upload" }}
        secondaryAction={{ label: "Book Procurement Call", href: "/book" }}
        variant="gradient"
        size="large"
        className="py-[160px]!"
      />
    </>
  );
}

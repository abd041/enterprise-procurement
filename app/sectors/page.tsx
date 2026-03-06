import type { Metadata } from "next";
import Link from "next/link";
import { HeroSection, CTASection, CardGrid } from "@/components";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Sectors | Public, NHS, Education, Finance & Enterprise",
  description:
    "Sector-ready IT supply and support for education, NHS, public sector, finance and enterprise. Tender documentation and governance, UK + EU.",
  path: "/sectors",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1920&q=85";

const CARD_STYLE =
  "flex h-full flex-col rounded-[12px] border border-slate-200/80 bg-white p-7 transition-all duration-[0.25s] ease-out hover:-translate-y-1.5 hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 p-[22px] sm:p-7";
const CARD_SHADOW = { boxShadow: "0 14px 36px rgba(0,0,0,0.08)" };

const SECTOR_CARDS = [
  {
    title: "Education",
    description:
      "Device programmes, campus Wi-Fi, rollout governance and reporting.",
    ctaLabel: "Education Tender Support",
    href: "/tenders",
    icon: (
      <svg className="h-9 w-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    title: "NHS & Healthcare",
    description:
      "Clinical endpoint estates, infrastructure refresh, staged rollouts, continuity-aligned support.",
    ctaLabel: "Healthcare Tender Support",
    href: "/tenders",
    icon: (
      <svg className="h-9 w-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: "Public Sector",
    description:
      "Framework-style documentation, DPS onboarding support, assurance packs.",
    ctaLabel: "Public Sector Procurement Call",
    href: "/book",
    icon: (
      <svg className="h-9 w-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" />
      </svg>
    ),
  },
  {
    title: "Financial Services & Regulated Enterprise",
    description:
      "Secure endpoints, data centre refresh programmes, resilience projects and SLA options.",
    ctaLabel: "Financial Sector Tender Support",
    href: "/tenders",
    icon: (
      <svg className="h-9 w-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const TRUST_ITEMS = [
  { label: "Bid Office", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { label: "Deployment Governance", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" },
  { label: "Service Desk", icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" },
  { label: "Compliance Documentation", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
  { label: "Data Centre Infrastructure", icon: "M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" },
];

function TrustIcon({ path }: { path: string }) {
  return (
    <svg className="h-[26px] w-[26px] transition-opacity duration-200 group-hover:opacity-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
  );
}

export default function SectorsPage() {
  return (
    <>
      <HeroSection
        title="Sector-Ready Procurement for Regulated and High-Scale Organisations"
        subtitle="We support procurement teams across regulated sectors with enterprise IT supply, data centre infrastructure, rollout governance and long-term support."
        primaryAction={{ label: "Submit Tender Pack", href: "/tenders" }}
        secondaryAction={{ label: "Book Procurement Call", href: "/book" }}
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="sectors"
      />

      {/* Section 2: Sector Cards Grid — 2x2 */}
      <section className="py-[120px]" aria-labelledby="sectors-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 id="sectors-title" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            Sector-Ready Supply &amp; Support
          </h2>
          <CardGrid columns={2} gap="lg" className="mt-14 sm:mt-16 gap-8!">
            {SECTOR_CARDS.map((card) => (
              <div
                key={card.title}
                className={`group ${CARD_STYLE}`}
                style={CARD_SHADOW}
              >
                <div className="flex flex-col gap-4">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#f4f7fb] text-slate-600 transition-opacity duration-200 group-hover:opacity-90 dark:bg-slate-700 dark:text-slate-300"
                    aria-hidden
                  >
                    {card.icon}
                  </span>
                  <h3 className="text-[22px] font-semibold tracking-tight text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="flex-1 text-base leading-[1.7] text-slate-600 dark:text-slate-400">
                    {card.description}
                  </p>
                  <Link
                    href={card.href}
                    className="inline-flex w-fit items-center rounded-xl border-2 border-slate-900 bg-slate-900 px-[18px] py-2.5 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:border-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 dark:focus-visible:outline-white"
                  >
                    {card.ctaLabel}
                  </Link>
                </div>
              </div>
            ))}
          </CardGrid>
        </div>
      </section>

      {/* Section 3: Trust / Procurement Assurance Strip */}
      <section
        className="border-y border-slate-200 bg-[#f7f9fc] py-[60px] dark:border-slate-800 dark:bg-slate-900/40"
        aria-label="Procurement assurance and capabilities"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-14 gap-y-10 sm:gap-x-20 lg:gap-x-24">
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

      {/* Section 4: Final CTA */}
      <CTASection
        title="Upload Tender Pack for Rapid Review"
        description="Our bid office responds within 4 business hours with a structured response plan."
        primaryAction={{ label: "Submit Tender Pack", href: "/contact#upload" }}
        secondaryAction={{ label: "Book Procurement Call", href: "/book" }}
        variant="gradient"
        size="large"
        className="py-[150px]!"
      />
    </>
  );
}

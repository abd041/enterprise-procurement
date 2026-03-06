import type { Metadata } from "next";
import { CTASection, HeroSection } from "@/components";
import { createPageMetadata } from "@/lib/seo";
import { ResourceDownloads } from "./ResourceDownloads";

export const metadata: Metadata = createPageMetadata({
  title: "Procurement Resources | Tender Templates, Checklists & Guides",
  description:
    "Procurement toolkit for IT and data centre tenders: tender checklists, BOM guidance, risk matrices, rollout governance templates and SLA option guides.",
  path: "/resources",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1523958203904-cdcb402031fd?w=1920&q=85";

const TRUST_ITEMS = [
  { label: "Bid Office", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { label: "Deployment Governance", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" },
  { label: "Supply Chain Assurance", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { label: "Service Desk", icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" },
  { label: "Compliance Documentation", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
] as const;

function TrustIcon({ path }: { path: string }) {
  return (
    <svg className="h-6 w-6 transition-opacity duration-200 group-hover:opacity-[0.85]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
  );
}

export default function ResourcesPage() {
  return (
    <>
      {/* Section 1: Hero */}
      <HeroSection
        title="Procurement Toolkit for IT & Data Centre Tenders"
        subtitle="Templates, checklists and guides designed to support procurement teams evaluating enterprise infrastructure projects and IT service tenders."
        primaryAction={{ label: "Access Procurement Toolkit", href: "/resources#downloads" }}
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="logistics"
      />

      {/* Section 2: Resource Download List */}
      <ResourceDownloads />

      {/* Section 3: Procurement Trust Strip */}
      <section
        className="border-y border-slate-200 bg-[#f7f9fc] py-[60px] dark:border-slate-800 dark:bg-slate-900/40"
        aria-label="Procurement assurance and capabilities"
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

      {/* Section 4: Final CTA */}
      <CTASection
        title="Need Guidance on an Upcoming Tender?"
        description="Ask our bid office a question about procurement templates, tender responses or infrastructure evaluation frameworks."
        primaryAction={{ label: "Ask Our Bid Office a Question", href: "/contact" }}
        secondaryAction={{ label: "Upload Tender Scope", href: "/contact#upload" }}
        variant="gradient"
        size="large"
        className="py-[160px]!"
      />
    </>
  );
}

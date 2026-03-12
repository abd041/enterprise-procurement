import type { Metadata } from "next";
import { CTASection, HeroSection } from "@/components";
import { createPageMetadata } from "@/lib/seo";
import { CaseStudiesSection } from "./CaseStudiesSection";
import type { CaseStudyItem } from "./CaseStudiesSection";

export const metadata: Metadata = createPageMetadata({
  title: "Case Studies | Enterprise IT + Data Centre Delivery Outcomes",
  description:
    "Representative outcomes: multi-site deployments, infrastructure refresh, data centre procurement and long-term support models for enterprise and public sector.",
  path: "/case-studies",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&q=85";

const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "1",
    category: "multi-site",
    title: "Multi-Site Campus Device Rollout",
    challenge:
      "Education provider needed coordinated device deployment and configuration across 40+ sites with strict term-time windows and acceptance sign-off.",
    approach:
      "Staged rollout by region with central staging, asset tagging and site-by-site acceptance. Governance included RAID logs and weekly reporting.",
    delivered:
      "Devices delivered, configured and accepted at all sites within agreed windows. POD and acceptance evidence per site.",
    assurance:
      "Governance pack, escalation paths, reporting cadence and exception handling documented and followed throughout.",
    result:
      "On-time delivery and acceptance across all sites; procurement and project team satisfied with governance and evidence.",
  },
  {
    id: "2",
    category: "infrastructure-refresh",
    title: "NHS Endpoint Estate Refresh",
    challenge:
      "NHS trust required refresh of clinical and office endpoints with minimal disruption, compliance documentation and warranty alignment.",
    approach:
      "Phased refresh by building and department, with warranty tracking, spares strategy and secure disposal of legacy equipment.",
    delivered:
      "New endpoints deployed; legacy assets recovered and disposed via approved channels. Full asset and warranty reporting.",
    assurance:
      "Compliance documentation, disposal certificates and audit-ready reporting provided to procurement and IT.",
    result:
      "Estate refreshed on schedule with full compliance and disposal evidence; reduced support incidents and extended warranty coverage.",
  },
  {
    id: "3",
    category: "data-centre",
    title: "Data Centre Compute and Storage Refresh",
    challenge:
      "Public sector body needed refresh of data centre compute and storage with coordinated delivery, installation support and handover documentation.",
    approach:
      "BOM governance, lead-time management and phased delivery. Installation coordination and acceptance testing per rack.",
    delivered:
      "Hardware delivered and installed; cabling and configuration completed. Handover packs and as-built documentation provided.",
    assurance:
      "Technical schedules, substitution governance, RMA process and lifecycle reporting aligned to contract and audit.",
    result:
      "Refresh completed within programme; procurement and technical teams had clear visibility and governance throughout.",
  },
  {
    id: "4",
    category: "long-term-support",
    title: "Enterprise Service Desk and Lifecycle Support",
    challenge:
      "Large enterprise required single accountable partner for service desk, incident management, lifecycle reporting and refresh planning.",
    approach:
      "Named service manager, SLA options, escalation model and structured reporting. Lifecycle and warranty tracking across the estate.",
    delivered:
      "Ongoing support, incident resolution and regular reporting. Refresh and warranty recommendations aligned to budget cycles.",
    assurance:
      "SLA options, reporting samples and governance documentation provided at tender and maintained throughout contract.",
    result:
      "Stable support model with clear ownership; procurement and IT leadership have consistent reporting and governance.",
  },
  {
    id: "5",
    category: "multi-site",
    title: "Regional Office Network and Wi-Fi Deployment",
    challenge:
      "Financial services organisation needed network and Wi-Fi upgrade across 12 regional offices with minimal downtime and audit trail.",
    approach:
      "Site-by-site scheduling, pre-staging and cutover planning. Change control and acceptance criteria agreed with client.",
    delivered:
      "Network and Wi-Fi equipment installed and commissioned at all sites. Acceptance sign-off and handover documentation per site.",
    assurance:
      "Change control, acceptance evidence and audit-friendly reporting. Compliance with client security and access policies.",
    result:
      "All sites upgraded on schedule; zero unplanned outages. Procurement and facilities had full visibility and sign-off.",
  },
  {
    id: "6",
    category: "data-centre",
    title: "Hybrid Cloud and On-Prem Infrastructure",
    challenge:
      "Enterprise needed integrated delivery of on-prem servers, storage and hybrid cloud connectivity with single accountability.",
    approach:
      "Unified project governance, technical schedules and phased delivery. Coordination between hardware, network and cloud provisioning.",
    delivered:
      "On-prem infrastructure installed and connected; hybrid connectivity and handover completed. Documentation and runbooks provided.",
    assurance:
      "BOM governance, technical documentation and reporting aligned to contract. Substitutions and changes governed through formal process.",
    result:
      "Infrastructure delivered and operational; single point of accountability simplified procurement and project governance.",
  },
  {
    id: "7",
    category: "infrastructure-refresh",
    title: "Local Authority Desktop and Thin Client Refresh",
    challenge:
      "Council required refresh of desktop and thin client estate with secure disposal of legacy devices and proof of data sanitisation.",
    approach:
      "Phased rollout by department, asset tracking and disposal via approved WEEE and data destruction partners. Reporting at each stage.",
    delivered:
      "New devices deployed; legacy equipment collected, data sanitised and disposed. Asset lists and disposal certificates provided.",
    assurance:
      "Disposal and recycling evidence, ESG-aligned reporting and compliance documentation for procurement and audit.",
    result:
      "Estate refreshed with full disposal evidence; procurement and information governance requirements met.",
  },
  {
    id: "8",
    category: "long-term-support",
    title: "Ongoing Support and Lifecycle for Healthcare Estate",
    challenge:
      "Healthcare provider needed long-term support, lifecycle reporting and refresh planning for mixed endpoint and infrastructure estate.",
    approach:
      "Structured support model with SLA options, lifecycle reporting and refresh recommendations. Warranty and spares visibility.",
    delivered:
      "Ongoing support, lifecycle and asset reports, and refresh proposals. Coordination with internal IT and procurement.",
    assurance:
      "Reporting samples, escalation paths and governance documentation. Alignment to NHS and procurement frameworks where applicable.",
    result:
      "Predictable support and clear roadmap for refresh; procurement and IT have consistent reporting and cost visibility.",
  },
];

const TRUST_ITEMS = [
  { label: "Commercial & Proposal Management", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { label: "Deployment Governance", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" },
  { label: "Supply Chain Assurance", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { label: "Service Desk", icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" },
  { label: "Compliance Documentation", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
];

function TrustIcon({ path }: { path: string }) {
  return (
    <svg
      className="h-6 w-6 transition-opacity duration-200 group-hover:opacity-[0.85]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
  );
}

export default function CaseStudiesPage() {
  return (
    <>
      {/* Section 1: Hero */}
      <HeroSection
        title="Representative Outcomes Procurement Teams Can Evaluate"
        subtitle="Examples of enterprise infrastructure deployments, procurement programmes and long-term support models delivered for regulated and high-scale organisations."
        primaryAction={{ label: "Request Similar Proposal", href: "/contact" }}
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="logistics"
      />

      {/* Section 2 & 3: Filters + Case Study Grid */}
      <CaseStudiesSection caseStudies={CASE_STUDIES} />

      {/* Section 4: Procurement Trust Strip */}
      <section
        className="border-y border-slate-200 bg-[#f7f9fc] py-[60px] dark:border-slate-800 dark:bg-slate-900/40"
        aria-label="Procurement and delivery capabilities"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-10">
            {TRUST_ITEMS.map((item) => (
              <div
                key={item.label}
                className="group flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-4 sm:text-left"
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/80 text-slate-600 shadow-sm dark:bg-slate-700 dark:text-slate-300 [&_svg]:h-6 [&_svg]:w-6"
                  aria-hidden
                >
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

      {/* Section 5: Final CTA */}
      <CTASection
        title="Have a Similar Project Scope?"
        description="Upload project scope, infrastructure requirements or tender documentation and our procurement team will review and propose a structured delivery approach."
        primaryAction={{ label: "Upload Your Scope", href: "/contact#upload" }}
        secondaryAction={{ label: "Request Similar Proposal", href: "/contact" }}
        variant="gradient"
        size="large"
        className="py-[160px]!"
      />
    </>
  );
}

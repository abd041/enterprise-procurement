import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { HeroSection, TenderExplainer, CTASection } from "@/components";
import { ProcurementAssuranceSection } from "@/sections";
import { createPageMetadata } from "@/lib/seo";

const ProcurementPacksPanel = dynamic(
  () => import("@/components").then((m) => ({ default: m.ProcurementPacksPanel })),
  { ssr: true }
);

const BuiltToWinTenders = dynamic(
  () => import("@/sections").then((m) => ({ default: m.BuiltToWinTenders })),
  { ssr: true }
);

const WhatWeSupplySection = dynamic(
  () => import("@/sections").then((m) => ({ default: m.WhatWeSupplySection })),
  { ssr: true }
);

const EnterpriseGovernance = dynamic(
  () => import("@/sections").then((m) => ({ default: m.EnterpriseGovernance })),
  { ssr: true }
);

const EnterpriseDeliveryGovernance = dynamic(
  () => import("@/sections").then((m) => ({ default: m.EnterpriseDeliveryGovernance })),
  { ssr: true }
);

const SectorCoverageSection = dynamic(
  () => import("@/sections").then((m) => ({ default: m.SectorCoverageSection })),
  { ssr: true }
);

const CaseStudiesPreview = dynamic(
  () => import("@/sections").then((m) => ({ default: m.CaseStudiesPreview })),
  { ssr: true }
);

const ResourceHubPreview = dynamic(
  () => import("@/sections").then((m) => ({ default: m.ResourceHubPreview })),
  { ssr: true }
);

export const metadata: Metadata = createPageMetadata({
  title: "Enterprise IT & Data Centre Procurement",
  description:
    "Enterprise IT and data centre procurement partner for UK and Western Europe. Tender response, framework-ready packs, 4-hour response and supply chain support for education, NHS, public sector and financial services.",
  path: "/",
});

const HERO_BACKGROUND_IMAGE =
  "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1920&q=85";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection
        title="Enterprise IT & Data Centre Procurement Partner for UK and Western Europe Tenders"
        subtitle="Enterprise-grade IT supply, installation coordination and long-term support built to win tenders."
        primaryAction={{ label: "Submit Tender Pack", href: "/tenders" }}
        secondaryAction={{ label: "Book Procurement Strategy Call", href: "/book" }}
        trustItems={[
          "Bid Office response within 4 business hours",
          "Framework-ready packs",
          "UK & Germany delivery capability",
        ]}
        backgroundImageUrl={HERO_BACKGROUND_IMAGE}
      />

      <ProcurementAssuranceSection
        title="Procurement Assurance"
        subtitle="What you can expect from our tender and procurement support."
        className="bg-slate-50 dark:bg-slate-900/30"
      />

      <TenderExplainer
        title="3-Step Tender Submission Explainer"
        subtitle="Upload your pack, we review and respond—with a clear response plan within 4 hours."
        className="bg-slate-50 dark:bg-slate-900/30"
      />

      <ProcurementPacksPanel
        title="Request Packs"
        description="Request sample packs to support your tenders and procurement decisions."
      />

      <BuiltToWinTenders />

      <WhatWeSupplySection />

      <EnterpriseGovernance />

      <EnterpriseDeliveryGovernance
        subtitle="Structured governance, supply chain assurance and service continuity built for enterprise delivery."
      />

      <SectorCoverageSection />

      <CaseStudiesPreview />

      <ResourceHubPreview />

      <CTASection
        title="Ready to Submit Your Tender?"
        description="Submit your tender pack for a 4-hour response plan, or book a call to discuss your procurement strategy."
        primaryAction={{ label: "Submit Tender Pack", href: "/tenders" }}
        secondaryAction={{ label: "Book Procurement Call", href: "/book" }}
        variant="gradient"
        size="large"
      />
    </div>
  );
}

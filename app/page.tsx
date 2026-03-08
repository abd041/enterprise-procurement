import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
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

const CybersecuritySection = dynamic(
  () => import("@/sections").then((m) => ({ default: m.CybersecuritySection })),
  { ssr: true }
);

export const metadata: Metadata = createPageMetadata({
  title: "Enterprise IT Procurement & Infrastructure Solutions",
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
        title="Enterprise IT Procurement & Infrastructure Solutions"
        subtitle="Delivering secure, scalable technology procurement for enterprises, public sector organisations and education providers across the UK and Europe. We supply laptops, servers, networking infrastructure and cybersecurity solutions supported by structured procurement governance and compliance documentation."
        primaryAction={{ label: "Request Enterprise Pricing", href: "/contact" }}
        secondaryAction={{ label: "Book Procurement Consultation", href: "/book" }}
        trustItems={[
          "Supporting enterprise technology procurement with over 25 years of combined industry experience.",
          "Technology solutions sourced through leading global vendors including Dell, Lenovo, HP, Cisco and Microsoft.",
          "Bid Office response within 4 business hours",
          "Framework-ready packs",
          "UK & EU delivery capability",
        ]}
        backgroundImageUrl={HERO_BACKGROUND_IMAGE}
      >
        <Link
          href="/resources"
          className="rounded-xl border-2 border-white bg-white/10 px-10 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-12 sm:py-5 sm:text-lg"
        >
          Download Compliance Pack
        </Link>
      </HeroSection>

      <ProcurementAssuranceSection
        title="Procurement Assurance"
        subtitle="Our delivery model is structured to support organisations operating within enterprise procurement and public sector governance frameworks."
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

      <CybersecuritySection />

      <CaseStudiesPreview />

      <ResourceHubPreview />

      <CTASection
        title="Ready to Start Your Procurement Programme?"
        description="Request enterprise pricing, book a consultation or download our compliance pack."
        primaryAction={{ label: "Book Consultation", href: "/book" }}
        secondaryAction={{ label: "Request Pricing", href: "/contact" }}
        variant="gradient"
        size="large"
      />
    </div>
  );
}

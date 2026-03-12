import type { Metadata } from "next";
import Image from "next/image";
import { HeroSection } from "@/components";
import {
  DeliveryGovernanceIconsSection,
  ProcurementTrustFooter,
  SupplierAssuranceBar,
  SupplierInformationPanel,
} from "@/sections";
import { createPageMetadata } from "@/lib/seo";

const HERO_BACKGROUND_IMAGE =
  "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1920&q=85";

export const metadata: Metadata = createPageMetadata({
  title: "Enterprise IT Infrastructure, Hardware and Technology Supply",
  description:
    "Enterprise technology supplier providing enterprise hardware, software, infrastructure and managed IT services across the UK and Europe, with structured delivery governance for procurement-led organisations.",
  path: "/",
});

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection
        title="Enterprise IT Infrastructure, Hardware and Technology Supply"
        subtitle="We supply enterprise hardware, software, infrastructure and managed IT services to organisations across the UK and Europe. Our delivery model is designed for procurement teams seeking reliable technology partners capable of supporting infrastructure modernisation, workforce device programmes, data centre upgrades and long-term IT operations. We combine supply capability, technical expertise and structured delivery governance to support organisations operating in complex digital environments."
        primaryAction={{ label: "Request Capability Statement", href: "/contact" }}
        secondaryAction={{ label: "Speak With Enterprise Sales", href: "/contact" }}
        backgroundImageUrl={HERO_BACKGROUND_IMAGE}
      />

      {/* Main 2-column layout: sections 2–8 + Supplier Information Panel */}
      <section className="bg-slate-50 py-16 dark:bg-slate-900/30 sm:py-20 lg:py-24">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-4 sm:px-6 lg:grid lg:grid-cols-[3fr,1fr] lg:items-start lg:gap-16 lg:px-8">
          <div className="space-y-16">
            {/* 2. Supplier Assurance Bar */}
            <SupplierAssuranceBar />

            {/* 3. OUR CORE CAPABILITIES */}
            <section aria-labelledby="core-capabilities-title">
              <div className="mx-auto max-w-3xl text-center">
                <h2
                  id="core-capabilities-title"
                  className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
                >
                  OUR CORE CAPABILITIES
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                  We support organisations with technology supply, infrastructure delivery and long-term IT operational support.
                </p>
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                <div className="rounded-[12px] border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                  <Image
                    src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=320&q=80"
                    alt="Enterprise laptops and infrastructure equipment in a workspace"
                    width={320}
                    height={200}
                    className="mb-4 h-40 w-full rounded-[10px] object-cover"
                  />
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    Hardware &amp; Infrastructure Supply
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    Enterprise laptops, desktops, workstations, servers, networking equipment and infrastructure components supplied
                    through structured procurement frameworks.
                  </p>
                </div>
                <div className="rounded-[12px] border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                  <Image
                    src="https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=320&q=80"
                    alt="Rows of servers and networking equipment in a data centre"
                    width={320}
                    height={200}
                    className="mb-4 h-40 w-full rounded-[10px] object-cover"
                  />
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    Data Centre Infrastructure
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    Servers, storage, networking and infrastructure upgrades for enterprise and regulated environments.
                  </p>
                </div>
                <div className="rounded-[12px] border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                  <Image
                    src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=320&q=80"
                    alt="Software code and dashboards on multiple monitors"
                    width={320}
                    height={200}
                    className="mb-4 h-40 w-full rounded-[10px] object-cover"
                  />
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    Software &amp; Licensing
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    Enterprise software supply, licensing optimisation and vendor-aligned procurement across major technology
                    platforms.
                  </p>
                </div>
                <div className="rounded-[12px] border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                  <Image
                    src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=320&q=80"
                    alt="IT professionals collaborating around a laptop in an office"
                    width={320}
                    height={200}
                    className="mb-4 h-40 w-full rounded-[10px] object-cover"
                  />
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">Managed IT Services</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    Operational support, monitoring and infrastructure management for organisations requiring ongoing IT service
                    continuity.
                  </p>
                </div>
              </div>
            </section>

            {/* 4. PROCUREMENT-READY DELIVERY MODEL */}
            <section aria-labelledby="procurement-ready-title">
              <div className="mx-auto max-w-3xl">
                <h2
                  id="procurement-ready-title"
                  className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
                >
                  PROCUREMENT-READY DELIVERY MODEL
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                  Our organisation is structured to support formal procurement processes and enterprise supplier evaluations.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                  We provide procurement teams with clear supplier information including:
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300" role="list">
                  <li>Supplier capability statements</li>
                  <li>Delivery governance structures</li>
                  <li>Service level agreements</li>
                  <li>Implementation methodology</li>
                  <li>Operational reporting models</li>
                </ul>
                <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                  These materials allow procurement teams to evaluate our organisation quickly and efficiently.
                </p>
              </div>
            </section>

            {/* 5. INDUSTRIES WE SUPPORT */}
            <section aria-labelledby="industries-title">
              <div className="mx-auto max-w-3xl text-center">
                <h2
                  id="industries-title"
                  className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
                >
                  INDUSTRIES WE SUPPORT
                </h2>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    label: "Education",
                    image:
                      "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=400&q=80",
                    alt: "Students working on laptops in an education setting",
                  },
                  {
                    label: "Healthcare",
                    image:
                      "https://images.unsplash.com/photo-1584466977773-e625c37cdd50?auto=format&fit=crop&w=400&q=80",
                    alt: "Healthcare professionals in a clinical environment",
                  },
                  {
                    label: "Financial Services",
                    image:
                      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=400&q=80",
                    alt: "Corporate office with financial dashboards on screens",
                  },
                  {
                    label: "Public Sector",
                    image:
                      "https://images.unsplash.com/photo-1567784177951-6fa58317e16b?auto=format&fit=crop&w=400&q=80",
                    alt: "Public sector building with people entering",
                  },
                  {
                    label: "Enterprise Technology",
                    image:
                      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80",
                    alt: "Enterprise team collaborating in a modern office",
                  },
                  {
                    label: "Energy & Utilities",
                    image:
                      "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=400&q=80",
                    alt: "Energy infrastructure and power lines at sunset",
                  },
                ].map((industry) => (
                  <div
                    key={industry.label}
                    className="overflow-hidden rounded-[12px] border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
                  >
                    <Image
                      src={industry.image}
                      alt={industry.alt}
                      width={400}
                      height={220}
                      className="h-52 w-full object-cover"
                    />
                    <div className="px-4 py-3 text-sm font-medium text-slate-900 dark:text-slate-100">
                      {industry.label}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. Enterprise Delivery Governance (icons) */}
            <DeliveryGovernanceIconsSection />

            {/* 7. WHY ORGANISATIONS SELECT US */}
            <section aria-labelledby="why-title">
              <div className="mx-auto max-w-3xl">
                <h2
                  id="why-title"
                  className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
                >
                  WHY ORGANISATIONS SELECT US
                </h2>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300" role="list">
                  <li>Procurement-ready supplier model</li>
                  <li>Enterprise-grade technology expertise</li>
                  <li>Clear delivery governance and reporting</li>
                  <li>Responsive commercial engagement</li>
                  <li>Long-term service capability</li>
                </ul>
              </div>
            </section>

            {/* 8. PROCUREMENT CONTACT */}
            <section aria-labelledby="procurement-contact-title">
              <div className="mx-auto max-w-3xl rounded-[12px] border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:p-7">
                <h2
                  id="procurement-contact-title"
                  className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
                >
                  PROCUREMENT CONTACT
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                  If your organisation is planning a technology procurement or infrastructure refresh, our team can provide supplier
                  documentation and commercial guidance.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-[10px] bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
                  >
                    Request Capability Statement
                  </a>
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-[10px] border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition-colors duration-150 hover:border-slate-400 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-500"
                  >
                    Book Intro Call
                  </a>
                </div>
              </div>
            </section>
          </div>

          {/* Supplier Information Panel (right column) */}
          <div className="lg:mt-0">
            <SupplierInformationPanel />
          </div>
        </div>
      </section>

      {/* 9. PROCUREMENT TRUST FOOTER (sits above global footer) */}
      <ProcurementTrustFooter />
    </div>
  );
}

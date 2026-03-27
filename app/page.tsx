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

/**
 * Industry cards — scenes aligned to procurement reference (laptops/classroom, clinical tech, fintech, ops centre, enterprise dev, solar field).
 * To use your own exported assets, add JPG/WEBP files under public/industries/ and set image to e.g. "/industries/education.jpg".
 */
const INDUSTRIES_WE_SUPPORT = [
  {
    title: "Education",
    image: "/images/education.png",
    alt: "Students and professionals working on laptops at a shared desk in a modern learning space",
  },
  {
    title: "Healthcare",
    image: "/images/healthcare.png",
    alt: "Doctor in a clinical setting reviewing a tablet computer",
  },
  {
    title: "Financial Services",
    image:
      "/images/Financial%20trader%20in%20a%20modern%20office.png",
    alt: "Financial trader working in a modern office environment",
  },
  {
    title: "Public Sector",
    image: "/images/Public%20Sector.png",
    alt: "Public sector technology and operations environment",
  },
  {
    title: "Enterprise Technology",
    image: "/images/Enterprise%20Technology.png",
    alt: "Enterprise technology team and systems in a modern workplace",
  },
  {
    title: "Energy & Utilities",
    image: "/images/Energy.png",
    alt: "Energy and utilities infrastructure and technology",
  },
] as const;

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
              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {INDUSTRIES_WE_SUPPORT.map((industry) => (
                  <div
                    key={industry.title}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_4px_24px_rgba(15,23,42,0.06)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_20px_40px_-12px_rgba(15,23,42,0.18)] dark:border-slate-700/80 dark:bg-slate-900/40 dark:hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.45)]"
                  >
                    <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <Image
                        src={industry.image}
                        alt={industry.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="border-t border-slate-100 bg-white px-4 py-3.5 dark:border-slate-700 dark:bg-slate-900/80">
                      <h3 className="text-left text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-base">
                        {industry.title}
                      </h3>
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

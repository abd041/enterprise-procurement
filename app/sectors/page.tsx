import type { Metadata } from "next";

import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "SECTOR EXPERIENCE",
  description:
    "Sector experience across education, healthcare, public sector, financial services and enterprise environments where reliability, governance and supplier accountability are essential.",
  path: "/sectors",
});

export default function SectorsPage() {
  return (
    <div className="bg-slate-50 py-16 dark:bg-slate-900/30 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8 space-y-16">
        <section aria-labelledby="sector-experience-title">
          <h1
            id="sector-experience-title"
            className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
          >
            SECTOR EXPERIENCE
          </h1>
          <p className="mt-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            We support organisations operating in regulated and high-scale environments where reliability, governance and supplier
            accountability are essential.
          </p>
        </section>

        <section aria-labelledby="education-title">
          <h2
            id="education-title"
            className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            EDUCATION
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            Technology supply and device deployment for schools, colleges and universities including multi-site rollout programmes.
          </p>
        </section>

        <section aria-labelledby="healthcare-title">
          <h2
            id="healthcare-title"
            className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            HEALTHCARE
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            Secure infrastructure and endpoint supply supporting operational continuity across healthcare environments.
          </p>
        </section>

        <section aria-labelledby="public-sector-title">
          <h2
            id="public-sector-title"
            className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            PUBLIC SECTOR
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            Technology supply aligned with public procurement requirements and governance expectations.
          </p>
        </section>

        <section aria-labelledby="financial-services-title">
          <h2
            id="financial-services-title"
            className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            FINANCIAL SERVICES
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            Infrastructure and endpoint environments designed for security-sensitive and regulated industries.
          </p>
        </section>

        <section aria-labelledby="enterprise-title">
          <h2
            id="enterprise-title"
            className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            ENTERPRISE
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            Technology supply and infrastructure upgrades for corporate IT environments.
          </p>
        </section>

        <section aria-labelledby="sector-engagement-title">
          <div className="rounded-[12px] border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:p-7">
            <h2
              id="sector-engagement-title"
              className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
            >
              SECTOR ENGAGEMENT
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              Our team can provide sector-specific capability information, delivery models and commercial guidance for upcoming
              technology requirements.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-[10px] bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
              >
                Discuss Sector Requirement
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-[10px] border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition-colors duration-150 hover:border-slate-400 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-500"
              >
                Request Capability Statement
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

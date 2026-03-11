import type { Metadata } from "next";

import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "ABOUT OUR ORGANISATION",
  description:
    "Enterprise technology supplier supporting organisations across the UK and Europe with hardware, infrastructure, software and long-term operational support.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="bg-slate-50 py-16 dark:bg-slate-900/30 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8 space-y-16">
        <section aria-labelledby="about-organisation-title">
          <h1
            id="about-organisation-title"
            className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
          >
            ABOUT OUR ORGANISATION
          </h1>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            <p>
              We are an enterprise technology supplier supporting organisations across the UK and Europe.
            </p>
            <p>
              Our team brings experience in enterprise hardware supply, infrastructure deployment, cloud and cybersecurity
              environments, and long-term operational support.
            </p>
            <p>
              We work with organisations that require reliable technology partners capable of delivering scalable, secure and
              well-governed IT environments.
            </p>
          </div>
        </section>

        <section aria-labelledby="our-approach-title">
          <h2
            id="our-approach-title"
            className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            OUR APPROACH
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            Our delivery model focuses on:
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base" role="list">
            <li>Operational reliability</li>
            <li>Security and compliance</li>
            <li>Structured implementation governance</li>
            <li>Transparent reporting</li>
            <li>Long-term partnerships</li>
          </ul>
        </section>

        <section aria-labelledby="delivery-structure-title">
          <h2
            id="delivery-structure-title"
            className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            DELIVERY STRUCTURE
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            Our organisation operates with clearly defined operational functions:
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base" role="list">
            <li>Enterprise sales and solution design</li>
            <li>Commercial and proposal management</li>
            <li>Delivery governance and implementation oversight</li>
            <li>Service operations and support management</li>
            <li>Supplier assurance and escalation management</li>
          </ul>
        </section>

        <section aria-labelledby="geographic-delivery-title">
          <h2
            id="geographic-delivery-title"
            className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            GEOGRAPHIC DELIVERY
          </h2>
          <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white sm:text-lg">United Kingdom</h3>
              <p className="mt-1">
                Nationwide infrastructure supply and rollout support.
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white sm:text-lg">Europe</h3>
              <p className="mt-1">
                Cross-border supply coordination and enterprise delivery capability.
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white sm:text-lg">Germany</h3>
              <p className="mt-1">
                Support for enterprise infrastructure and digital transformation programmes.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="about-cta-title">
          <div className="rounded-[12px] border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:p-7">
            <h2
              id="about-cta-title"
              className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
            >
              Evaluating technology suppliers?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              Request our capability documentation or speak with our enterprise team.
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
    </div>
  );
}

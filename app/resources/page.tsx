import type { Metadata } from "next";
import Link from "next/link";
import { ProcurementTrustFooter } from "@/sections";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "PROCUREMENT RESOURCES",
  description:
    "Example governance and delivery documentation for enterprise technology procurement, including deployment, rollout and supplier governance structures.",
  path: "/resources",
});

const EXAMPLE_MATERIALS = [
  "Deployment governance example",
  "Infrastructure rollout structure",
  "Supplier escalation framework",
  "SLA structure example",
  "Risk and mitigation model",
] as const;

export default function ResourcesPage() {
  return (
    <>
      <div className="bg-slate-50 py-16 dark:bg-slate-900/30 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8 space-y-16">
          <section aria-labelledby="procurement-resources-title">
            <h1
              id="procurement-resources-title"
              className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
            >
              PROCUREMENT RESOURCES
            </h1>
            <p className="mt-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              This section provides example resources demonstrating how we
              structure deployment governance, rollout delivery and supplier
              management for enterprise technology environments.
            </p>
          </section>

          <section aria-labelledby="example-materials-title">
            <h2
              id="example-materials-title"
              className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
            >
              EXAMPLE MATERIALS
            </h2>
            <ul
              className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base"
              role="list"
            >
              {EXAMPLE_MATERIALS.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="resources-cta-title" className="border-t border-slate-200 pt-10 dark:border-slate-800">
            <h2
              id="resources-cta-title"
              className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl"
            >
              Request example governance or delivery documentation.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              If you would like to review example governance or delivery
              documentation, our team can provide sample materials on request.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[10px] bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
              >
                Request Example Documents
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center justify-center rounded-[10px] border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-400 dark:border-slate-600 dark:text-slate-100 dark:hover:border-slate-500"
              >
                Book Intro Call
              </Link>
            </div>
          </section>
        </div>
      </div>

      <ProcurementTrustFooter />
    </>
  );
}


import Link from "next/link";
import { SectionContainer } from "@/components";

export function ProcurementTrustFooter() {
  return (
    <SectionContainer as="section" ariaLabel="Built for enterprise procurement">
      <div className="rounded-[16px] border border-slate-200/80 bg-[#f7f9fc] px-6 py-10 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:px-10 sm:py-12">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Built for Enterprise Procurement
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
          Our organisation supports procurement-led buying environments by providing clear supplier documentation, structured delivery
          governance, transparent commercial engagement and reliable long-term support capability.
        </p>
        <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
          For procurement enquiries or supplier information:
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-[10px] bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            Request Capability Statement
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-[10px] border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition-colors duration-150 hover:border-slate-400 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-500"
          >
            Contact Enterprise Sales
          </Link>
        </div>
      </div>
    </SectionContainer>
  );
}


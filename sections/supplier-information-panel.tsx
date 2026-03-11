import Link from "next/link";
import { SectionContainer } from "@/components";

export function SupplierInformationPanel() {
  return (
    <SectionContainer as="aside" ariaLabel="Supplier information panel">
      <div className="rounded-[12px] border border-slate-200/80 bg-white p-[22px] shadow-sm dark:border-slate-800 dark:bg-slate-900/70 sm:p-7">
        <h2 className="text-[22px] font-semibold tracking-tight text-slate-900 dark:text-white">
          Supplier Information
        </h2>
        <ul className="mt-5 space-y-3 text-sm leading-[1.7] text-slate-700 dark:text-slate-300" role="list">
          <li className="flex gap-3">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
            <span>Capability Statement Available</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
            <span>Delivery Governance Overview</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
            <span>Service Level Agreements</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
            <span>Reporting Examples</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
            <span>Supplier Compliance Information</span>
          </li>
        </ul>
        <div className="mt-6">
          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center rounded-[10px] bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            Request Supplier Information
          </Link>
        </div>
      </div>
    </SectionContainer>
  );
}


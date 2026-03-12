import { SectionContainer } from "@/components";

export function SupplierAssuranceBar() {
  return (
    <SectionContainer as="section" ariaLabel="Trusted enterprise technology supplier">
      <div className="rounded-[12px] border border-slate-200/80 bg-white px-6 py-8 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:px-8 sm:py-10">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="text-center text-[26px] font-semibold tracking-tight text-slate-900 dark:text-white sm:text-[30px]">
            Trusted Enterprise Technology Supplier
          </h2>
          <ul className="mt-8 grid gap-x-8 gap-y-4 text-sm text-slate-700 dark:text-slate-300 sm:grid-cols-2 lg:grid-cols-3">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
              <span>Procurement-ready supplier model</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
              <span>Structured delivery governance</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
              <span>Enterprise infrastructure expertise</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
              <span>UK &amp; European delivery capability</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
              <span>Vendor-aligned supply chain</span>
            </li>
          </ul>
        </div>
      </div>
    </SectionContainer>
  );
}


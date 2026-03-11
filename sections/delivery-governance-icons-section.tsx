import { SectionContainer } from "@/components";

const ICON_CLASSES =
  "flex h-10 w-10 items-center justify-center rounded-lg bg-[#f3f6fa] text-slate-700 dark:bg-slate-800 dark:text-slate-200";

export function DeliveryGovernanceIconsSection() {
  return (
    <SectionContainer as="section" ariaLabel="Enterprise delivery governance">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Enterprise Delivery Governance
        </h2>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[12px] border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
          <div className={ICON_CLASSES} aria-hidden>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
            Implementation Governance
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            Structured project planning and delivery oversight.
          </p>
        </div>

        <div className="rounded-[12px] border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
          <div className={ICON_CLASSES} aria-hidden>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
            Operational Reporting
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            Clear service reporting and operational transparency.
          </p>
        </div>

        <div className="rounded-[12px] border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
          <div className={ICON_CLASSES} aria-hidden>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
            Supplier Accountability
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            Defined ownership, escalation and service management.
          </p>
        </div>

        <div className="rounded-[12px] border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
          <div className={ICON_CLASSES} aria-hidden>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
            Lifecycle Support
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            Technology lifecycle management and operational continuity.
          </p>
        </div>
      </div>
    </SectionContainer>
  );
}


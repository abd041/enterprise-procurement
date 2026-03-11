import { SectionContainer } from "@/components";

const STEPS = [
  "Initial Supplier Discussion",
  "Capability Documentation Review",
  "Technical & Commercial Proposal",
  "Procurement Evaluation",
  "Implementation Mobilisation",
] as const;

export function ProcurementTimeline() {
  return (
    <SectionContainer
      as="section"
      ariaLabel="Supplier engagement process timeline"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Supplier Engagement Process
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
          A typical engagement follows these stages from initial discussion
          through to implementation mobilisation.
        </p>
      </div>
      <ol
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5"
        aria-label="Supplier engagement steps"
      >
        {STEPS.map((label, index) => (
          <li
            key={label}
            className="flex flex-col items-start rounded-[12px] border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:p-5"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white dark:bg-slate-100 dark:text-slate-900">
              {index + 1}
            </span>
            <p className="mt-3 text-sm font-medium leading-snug text-slate-900 dark:text-white">
              {label}
            </p>
          </li>
        ))}
      </ol>
    </SectionContainer>
  );
}


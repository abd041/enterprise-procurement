export interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

export interface ProcessStepsProps {
  steps: ProcessStep[];
  title?: string;
  subtitle?: string;
  className?: string;
}

export function ProcessSteps({
  steps,
  title,
  subtitle,
  className = "",
}: ProcessStepsProps) {
  return (
    <section className={`py-12 sm:py-16 ${className}`.trim()} aria-labelledby="process-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="mx-auto max-w-2xl text-center">
            {title && (
              <h2 id="process-title" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-base text-slate-600 dark:text-slate-400">{subtitle}</p>
            )}
          </div>
        )}
        <div className="mx-auto mt-12 max-w-4xl">
          <ol className="space-y-8 sm:space-y-12">
            {steps.map((step, index) => (
              <li
                key={step.number}
                className="relative flex gap-6 sm:gap-8"
                aria-label={`Step ${step.number}: ${step.title}`}
              >
                {index < steps.length - 1 && (
                  <span
                    className="absolute left-[19px] top-10 hidden h-full w-0.5 bg-slate-200 dark:bg-slate-700 sm:left-[27px] sm:block"
                    aria-hidden
                  />
                )}
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white dark:bg-white dark:text-slate-900 sm:h-14 sm:w-14 sm:text-base"
                  aria-hidden
                >
                  {step.number}
                </span>
                <div className="flex-1 pb-8 sm:pb-0">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-400">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

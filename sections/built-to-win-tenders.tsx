import Link from "next/link";

const ADVANTAGES = [
  "Experienced enterprise IT specialists",
  "Strong cybersecurity architecture capability",
  "Scalable supply chain partnerships",
  "Structured procurement documentation",
  "Reliable UK and EU technology delivery",
];

function CheckIcon() {
  return (
    <svg
      className="h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-500"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export interface BuiltToWinTendersProps {
  className?: string;
}

/**
 * "Why Organisations Work With Us" section with bullet list and closing paragraph.
 */
export function BuiltToWinTenders({ className = "" }: BuiltToWinTendersProps) {
  return (
    <section
      className={`bg-slate-50 py-[120px] dark:bg-slate-900/30 ${className}`.trim()}
      aria-labelledby="built-to-win-title"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
          <h2
            id="built-to-win-title"
            className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]"
          >
            Why Organisations Work With Us
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg lg:mt-5">
            Organisations choose us because we combine enterprise technology expertise with structured procurement governance.
          </p>
        </div>
        <div className="mx-auto mt-14 max-w-2xl lg:max-w-3xl sm:mt-16">
          <p className="text-center text-base font-medium text-slate-700 dark:text-slate-300 sm:text-lg">
            Key advantages include:
          </p>
          <ul className="mt-6 space-y-4 sm:space-y-5" aria-label="Key advantages">
            {ADVANTAGES.map((item, index) => (
              <li key={index} className="flex gap-4 sm:gap-5">
                <span className="mt-0.5" aria-hidden>
                  <CheckIcon />
                </span>
                <span className="text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-center text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            Our goal is to support organisations with secure, compliant and scalable technology procurement programmes.
          </p>
        </div>
        <div className="mt-12 text-center sm:mt-14 lg:mt-16">
          <Link
            href="/book"
            className="inline-flex rounded-lg bg-slate-900 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
          >
            Book Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}

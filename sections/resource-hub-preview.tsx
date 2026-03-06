import Link from "next/link";

const ICON_CLASS = "h-8 w-8";

const DocumentIcon = () => (
  <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const TemplateIcon = () => (
  <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
  </svg>
);

const DownloadIcon = () => (
  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

const PREVIEW_RESOURCES = [
  {
    title: "Tender checklist",
    type: "Guide",
    href: "/resources",
    description:
      "A practical checklist for preparing and submitting tender responses—from pack review to final submission.",
    icon: <DocumentIcon />,
  },
  {
    title: "BOM guidance",
    type: "Guide",
    href: "/resources",
    description:
      "Guidance on building and presenting bills of materials for procurement and tender responses.",
    icon: <DocumentIcon />,
  },
  {
    title: "Risk matrix template",
    type: "Template",
    href: "/resources",
    description:
      "A template to capture and score procurement and delivery risks with clear ownership and mitigation.",
    icon: <TemplateIcon />,
  },
  {
    title: "SLA option guide",
    type: "Guide",
    href: "/resources",
    description:
      "Overview of typical SLA options and escalation paths for support and delivery contracts.",
    icon: <DocumentIcon />,
  },
];

export interface ResourceHubPreviewProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

/**
 * Procurement Resource Hub section: 4 resource cards linking to /resources.
 */
export function ResourceHubPreview({
  title = "Procurement Resource Hub",
  subtitle = "Guides, templates and tools to support your procurement and tender processes.",
  className = "",
}: ResourceHubPreviewProps) {
  return (
    <section
      className={`py-[120px] ${className}`.trim()}
      aria-labelledby="resource-hub-preview-title"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
          <div className="mx-auto max-w-2xl text-center sm:mx-0 sm:text-left">
            <h2
              id="resource-hub-preview-title"
              className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]"
            >
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
              {subtitle}
            </p>
          </div>
          <Link
            href="/resources"
            className="shrink-0 text-sm font-semibold text-slate-900 dark:text-white hover:underline"
          >
            View all resources →
          </Link>
        </div>
        <div className="mt-14 grid gap-8 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: "32px" }}>
          {PREVIEW_RESOURCES.map((resource) => (
            <Link
              key={resource.href + resource.title}
              href={resource.href}
              className="group flex flex-col rounded-[12px] border border-slate-200/80 bg-white p-7 transition-all duration-200 hover:-translate-y-1.5 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700"
              style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }}
            >
              <span
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 transition-colors group-hover:bg-slate-200 group-hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:group-hover:bg-slate-700 dark:group-hover:text-white"
                aria-hidden
              >
                {resource.icon}
              </span>
              <span className="inline-flex w-fit rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                {resource.type}
              </span>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                {resource.title}
              </h3>
              <p className="mt-3 flex-1 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                {resource.description}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors group-hover:border-slate-300 group-hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/60 dark:text-white dark:group-hover:bg-slate-700/80">
                <DownloadIcon />
                Download
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";

const PREVIEW_CASES = [
  {
    title: "Public sector framework win",
    sector: "Public Sector",
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    challenge:
      "A technology provider needed to secure a place on a major public sector framework with a tight submission deadline and strict compliance requirements.",
    approach:
      "We mapped requirements to our governance model, assigned a dedicated bid team and delivered a structured response with full audit trail and sign-off.",
    delivered:
      "Framework-ready response pack, compliance evidence and SLA options aligned to the buying authority’s terms.",
    result:
      "Successful place on the framework with a 4-hour initial response plan and on-time final submission.",
    href: "/case-studies",
  },
  {
    title: "NHS trust IT infrastructure",
    sector: "NHS & Healthcare",
    imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80",
    challenge:
      "An NHS trust required end-to-end supply, installation and support for a critical infrastructure refresh while meeting clinical and data governance standards.",
    approach:
      "We coordinated with the trust’s procurement and IT teams, provided framework-aligned pricing and project delivery, and ensured full documentation for audit.",
    delivered:
      "Hardware supply, installation coordination, handover documentation and ongoing support with defined SLAs.",
    result:
      "Infrastructure delivered on schedule with full compliance documentation and a clear escalation path for the trust.",
    href: "/case-studies",
  },
  {
    title: "Financial services data centre refresh",
    sector: "Financial Services",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    challenge:
      "A financial institution needed a compliant, low-risk procurement route for a data centre refresh with strict security and continuity requirements.",
    approach:
      "We aligned to their governance and risk framework, provided supply chain assurance and service continuity documentation, and coordinated staged delivery.",
    delivered:
      "Data centre infrastructure supply, project coordination, BCP alignment and transition support.",
    result:
      "Refresh completed within agreed timelines with full audit trail and continuity plans in place.",
    href: "/case-studies",
  },
];

export interface CaseStudiesPreviewProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

/**
 * Case studies preview: 3 cards with Challenge, Approach, Delivered, Result and enterprise imagery.
 */
export function CaseStudiesPreview({
  title = "Case Studies",
  subtitle = "See how we help organisations win and deliver on large tenders.",
  className = "",
}: CaseStudiesPreviewProps) {
  return (
    <section
      className={`bg-slate-50 py-[120px] dark:bg-slate-900/30 ${className}`.trim()}
      aria-labelledby="case-studies-preview-title"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
          <div className="mx-auto max-w-2xl text-center sm:mx-0 sm:text-left">
            <h2
              id="case-studies-preview-title"
              className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]"
            >
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
              {subtitle}
            </p>
          </div>
          <Link
            href="/case-studies"
            className="shrink-0 text-sm font-semibold text-slate-900 dark:text-white hover:underline"
          >
            View all case studies →
          </Link>
        </div>
        <div className="mt-14 grid gap-8 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: "32px" }}>
          {PREVIEW_CASES.map((item) => (
            <article
              key={item.href + item.title}
              className="group flex flex-col overflow-hidden rounded-[12px] border border-slate-200/80 bg-white transition-all duration-200 hover:-translate-y-1.5 dark:border-slate-800 dark:bg-slate-900/50"
              style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }}
            >
              <div className="relative h-[240px] w-full shrink-0 overflow-hidden bg-slate-200 dark:bg-slate-800">
                <Image
                  src={item.imageUrl}
                  alt=""
                  fill
                  loading="lazy"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div
                  className="absolute inset-0 bg-slate-900/0 transition-colors duration-300 group-hover:bg-slate-900/40"
                  aria-hidden
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {item.sector}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <dl className="mt-5 space-y-4 text-base">
                  <div>
                    <dt className="font-semibold text-slate-800 dark:text-slate-200">
                      Challenge
                    </dt>
                    <dd className="mt-1 leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.challenge}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-800 dark:text-slate-200">
                      Approach
                    </dt>
                    <dd className="mt-1 leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.approach}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-800 dark:text-slate-200">
                      Delivered
                    </dt>
                    <dd className="mt-1 leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.delivered}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-800 dark:text-slate-200">
                      Result
                    </dt>
                    <dd className="mt-1 leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.result}
                    </dd>
                  </div>
                </dl>
                <Link
                  href={item.href}
                  className="mt-6 inline-flex items-center text-sm font-semibold text-slate-900 dark:text-white hover:underline"
                >
                  Read full case study
                  <svg
                    className="ml-1 h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

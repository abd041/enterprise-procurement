import Link from "next/link";

const FOOTER_SECTIONS = [
  {
    title: "Solutions",
    links: [
      { href: "/hardware", label: "Hardware" },
      { href: "/data-centre", label: "Data Centre" },
      { href: "/software", label: "Software" },
      { href: "/services", label: "Services" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/sectors", label: "Sectors" },
      { href: "/case-studies", label: "Case Studies" },
      { href: "/resources", label: "Resources" },
    ],
  },
  {
    title: "Procurement",
    links: [
      { href: "/tenders", label: "Tenders" },
      { href: "/logistics", label: "Logistics" },
      { href: "/compliance", label: "Compliance" },
      { href: "/lifecycle", label: "Lifecycle" },
    ],
  },
  {
    title: "Engage",
    links: [
      { href: "/contact", label: "Request Capability Statement" },
      { href: "/book", label: "Book Intro Call" },
      { href: "/contact", label: "Contact Sales" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      role="contentinfo"
      className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-[60px] sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white"
            >
              Enterprise Procurement
            </Link>
            <p className="mt-3 max-w-xs text-sm text-slate-600 dark:text-slate-400">
              Enterprise technology supplier providing hardware, infrastructure, software and IT services across procurement-led organisations.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-3" role="list">
                {section.links.map(({ href, label }) => (
                  <li key={`${section.title}-${href}-${label}`}>
                    <Link
                      href={href}
                      className="text-sm text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 dark:border-slate-800 sm:flex-row">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} Enterprise Procurement. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link
              href="/contact"
              className="text-slate-500 transition-colors hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            >
              Privacy
            </Link>
            <Link
              href="/contact"
              className="text-slate-500 transition-colors hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            >
              Terms
            </Link>
            <Link
              href="/compliance"
              className="text-slate-500 transition-colors hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            >
              Compliance
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import { CTASection, HeroSection } from "@/components";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Book Introduction Call | Enterprise Technology Supply",
  description:
    "Book an introduction call with our enterprise team to discuss hardware supply, infrastructure programmes, software licensing or managed IT services.",
  path: "/book",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920&q=85";

const CALENDLY_URL = "[Calendly Link]";
const IS_CALENDLY_CONFIGURED =
  typeof CALENDLY_URL === "string" &&
  CALENDLY_URL.startsWith("http") &&
  !CALENDLY_URL.includes("[");

const TRUST_ITEMS = [
  {
    label: "Enterprise Procurement Support",
    icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
  {
    label: "Deployment Governance",
    icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3",
  },
  {
    label: "Supply Chain Assurance",
    icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  },
  {
    label: "Service Desk",
    icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
  },
  {
    label: "Compliance Documentation",
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
] as const;

function TrustIcon({ path }: { path: string }) {
  return (
    <svg
      className="h-6 w-6 transition-opacity duration-200 group-hover:opacity-[0.85]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
  );
}

export default function BookPage() {
  return (
    <>
      {/* Section 1: Hero */}
      <HeroSection
        title="Book an Introduction Call With Our Enterprise Team"
        subtitle="Discuss upcoming hardware supply, data centre infrastructure, software licensing or managed IT services requirements with our enterprise team."
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="logistics"
      />

      {/* Section 2: Calendly booking */}
      <section className="py-[120px]" aria-labelledby="calendly-title">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
              <h2
              id="calendly-title"
              className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-[36px]"
            >
              Schedule a Procurement Strategy Call
            </h2>
              <p className="mt-4 text-base leading-[1.7] text-[#6b7280] dark:text-slate-400 sm:text-lg">
              Use the scheduler below to book an introduction call with our enterprise team. We’ll cover supplier capability, delivery governance, commercial structures and service options.
            </p>
          </div>

          <div className="mt-12 sm:mt-14">
            <div
              className="mx-auto w-full max-w-5xl overflow-hidden rounded-[12px] border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900/50"
              style={{ boxShadow: "0 12px 32px rgba(0,0,0,0.08)" }}
            >
              {IS_CALENDLY_CONFIGURED ? (
                <div className="h-[720px] w-full sm:h-[780px] lg:h-[820px]">
                  <iframe
                    title="Calendly booking"
                    src={CALENDLY_URL}
                    className="h-full w-full"
                    frameBorder={0}
                    allow="camera; microphone; fullscreen"
                  />
                </div>
              ) : (
                <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 px-6 py-12 text-center sm:px-10">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    aria-hidden
                  >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <div className="max-w-2xl">
                    <p className="text-base font-semibold text-slate-900 dark:text-white">
                      Calendly embed not configured yet.
                    </p>
                    <p className="mt-2 text-sm leading-[1.7] text-[#6b7280] dark:text-slate-400">
                      Replace the <span className="font-mono">[Calendly Link]</span> placeholder in <span className="font-mono">app/book/page.tsx</span> with your Calendly embed URL.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Tender clock notice */}
      <section className="py-[120px] bg-slate-50 dark:bg-slate-900/30" aria-label="Tender urgency notice">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div
            className="mx-auto max-w-3xl rounded-[12px] border border-slate-200/80 bg-[#f7f9fc] p-6 text-center dark:border-slate-800 dark:bg-slate-900/40 sm:p-8"
            style={{ boxShadow: "0 12px 32px rgba(0,0,0,0.06)" }}
          >
            <p className="text-base font-semibold text-slate-900 dark:text-white sm:text-lg">
              Deadline approaching? Emergency tender support available.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Procurement Trust Strip */}
      <section
        className="border-y border-slate-200 bg-[#f7f9fc] py-[60px] dark:border-slate-800 dark:bg-slate-900/40"
        aria-label="Procurement assurance and capabilities"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-10 lg:gap-10">
            {TRUST_ITEMS.map((item) => (
              <div
                key={item.label}
                className="group flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-4 sm:text-left"
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/80 text-slate-600 shadow-sm dark:bg-slate-700 dark:text-slate-300 [&_svg]:h-6 [&_svg]:w-6"
                  aria-hidden
                >
                  <TrustIcon path={item.icon} />
                </span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Final CTA */}
      <CTASection
        title="Prefer to send details first?"
        description="Share your technology requirements with our enterprise team ahead of the introduction call."
        primaryAction={{ label: "Request Supplier Information", href: "/contact" }}
        variant="gradient"
        size="large"
        className="py-[160px]!"
      />
    </>
  );
}

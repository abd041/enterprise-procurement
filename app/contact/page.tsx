import type { Metadata } from "next";
import { CTASection, HeroSection, ProcurementPacksPanel, SecureTenderUploadForm } from "@/components";
import { createPageMetadata } from "@/lib/seo";
import { TenderExplainer } from "@/components";

export const metadata: Metadata = createPageMetadata({
  title: "Contact | Submit Tender Pack Securely | Response in 4 Hours",
  description:
    "Securely submit IT and data centre tender packs. Procurement support across UK and Western Europe including Germany deployments. Response in 4 hours.",
  path: "/contact",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&q=85";

const ASSURANCE_ITEMS = [
  "Framework-ready packs on request",
  "Tender response governance model",
  "SLA options and escalation paths",
  "Reporting samples available",
  "UK + Germany delivery capability",
] as const;

export default function ContactPage() {
  return (
    <>
      <HeroSection
        title="Contact Our Enterprise Solutions Team"
        subtitle="If you are planning a technology procurement programme or infrastructure project, our team can support you with consultation, pricing and procurement guidance. Speak with our specialists to discuss: enterprise hardware procurement • infrastructure upgrades • cybersecurity solutions • procurement support."
        primaryAction={{ label: "Book Consultation", href: "/book" }}
        secondaryAction={{ label: "Request Pricing", href: "/contact" }}
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="logistics"
      />

      {/* Section 2: Direct Procurement Contacts */}
      <section className="py-[120px]" aria-labelledby="direct-contacts-title">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="direct-contacts-title"
              className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-[36px]"
            >
              Direct Procurement Contacts
            </h2>
          </div>

          <div
            className="mx-auto mt-12 max-w-3xl rounded-[12px] border border-slate-200/80 bg-white p-[22px] dark:border-slate-800 dark:bg-slate-900/50 sm:p-7"
            style={{ boxShadow: "0 12px 32px rgba(0,0,0,0.08)" }}
          >
            <dl className="grid gap-6 sm:grid-cols-3">
              <div>
                <dt className="text-sm font-semibold text-slate-900 dark:text-white">Tender Desk Email</dt>
                <dd className="mt-1 text-sm leading-[1.7] text-[#6b7280] dark:text-slate-400">
                  [Tender Email]
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-slate-900 dark:text-white">Phone</dt>
                <dd className="mt-1 text-sm leading-[1.7] text-[#6b7280] dark:text-slate-400">[Phone]</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-slate-900 dark:text-white">Office Address</dt>
                <dd className="mt-1 text-sm leading-[1.7] text-[#6b7280] dark:text-slate-400">[UK Address]</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Section 3 + 4 + 7: Main contact layout (form + assurance sidebar) */}
      <section className="py-[120px] bg-slate-50 dark:bg-slate-900/30" aria-labelledby="upload-title">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr,360px] lg:items-start lg:gap-16">
            <div>
              {/* Section 7: Secure Tender Document Upload */}
              <div id="upload" className="scroll-mt-24">
                <h2
                  id="upload-title"
                  className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-[36px]"
                >
                  Secure Tender Document Upload
                </h2>
                <div
                  className="mt-6 rounded-[12px] border border-slate-200/80 bg-[#f7f9fc] p-6 text-center dark:border-slate-800 dark:bg-slate-900/40 sm:p-7"
                  style={{ boxShadow: "0 12px 32px rgba(0,0,0,0.06)" }}
                >
                  <p className="text-base font-semibold text-slate-900 dark:text-white">
                    Deadline approaching? Emergency tender support available.
                  </p>
                </div>

                <div
                  className="mt-8 rounded-[12px] border border-slate-200/80 bg-white p-[22px] dark:border-slate-800 dark:bg-slate-900/50 sm:p-7"
                  style={{ boxShadow: "0 14px 36px rgba(0,0,0,0.08)" }}
                >
                  <SecureTenderUploadForm
                    submitLabel="Submit Tender Pack"
                    confirmationMessage="We respond within 4 business hours (Mon–Fri) with clarifications, next steps and a structured response plan including mobilisation and SLA options."
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Procurement Assurance sidebar */}
            <aside
              className="rounded-[12px] border border-slate-200/80 bg-white p-[22px] dark:border-slate-800 dark:bg-slate-900/50 sm:p-7"
              style={{ boxShadow: "0 14px 36px rgba(0,0,0,0.08)" }}
              aria-labelledby="assurance-title"
            >
              <h3 id="assurance-title" className="text-[22px] font-semibold tracking-tight text-slate-900 dark:text-white">
                Procurement Assurance
              </h3>
              <ul className="mt-5 space-y-3" role="list">
                {ASSURANCE_ITEMS.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-[1.7] text-[#6b7280] dark:text-slate-400 sm:text-base">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 5: Tender submission explainer */}
      <TenderExplainer
        title="How Tender Submission Works"
        subtitle="Upload your pack, we review and respond—with a clear response plan within 4 hours (Mon–Fri)."
        className="bg-white dark:bg-slate-950"
      />

      {/* Section 6: Request packs panel */}
      <ProcurementPacksPanel
        title="Request Procurement Assurance Packs"
        description="Request sample packs to support your tender and procurement assurance requirements."
        className="rounded-none! border-x-0"
        variant="refined"
      />

      {/* Section 8: Final CTA */}
      <CTASection
        title="Need a Procurement Strategy Call?"
        description="Book a consultation to discuss enterprise hardware procurement, infrastructure upgrades, cybersecurity solutions and procurement support."
        primaryAction={{ label: "Book Consultation", href: "/book" }}
        secondaryAction={{ label: "Request Pricing", href: "/contact" }}
        variant="gradient"
        size="large"
        className="py-[160px]!"
      />
    </>
  );
}

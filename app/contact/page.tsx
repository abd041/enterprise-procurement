import type { Metadata } from "next";
import Link from "next/link";
import { HeroSection } from "@/components";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "CONTACT OUR ENTERPRISE TEAM",
  description:
    "Speak with us about hardware, infrastructure, software and managed service requirements. Our team can provide supplier information, capability documentation and structured engagement options for procurement-led organisations.",
  path: "/contact",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&q=85";

export default function ContactPage() {
  return (
    <>
      <HeroSection
        title="CONTACT OUR ENTERPRISE TEAM"
        subtitle="Speak with us about current or upcoming technology procurement, infrastructure projects or managed service requirements. Our team can provide supplier information, capability documentation and engagement options aligned to procurement-led buying environments."
        primaryAction={{ label: "Send Enquiry", href: "#contact-form" }}
        secondaryAction={{ label: "Book Intro Call", href: "/book" }}
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="logistics"
      />

      <section
        id="contact-form"
        className="bg-slate-50 py-16 dark:bg-slate-900/30 sm:py-20 lg:py-24"
        aria-labelledby="contact-form-title"
      >
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2
              id="contact-form-title"
              className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
            >
              Send an enquiry
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              Provide a short overview of your organisation and requirements and
              our team will respond with relevant supplier information or next
              steps.
            </p>
          </div>

          <form className="mt-8 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="organisation-name"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Organisation Name
                </label>
                <input
                  id="organisation-name"
                  name="organisationName"
                  type="text"
                  autoComplete="organization"
                  className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Contact Name
                </label>
                <input
                  id="contact-name"
                  name="contactName"
                  type="text"
                  autoComplete="name"
                  className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="work-email"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Work Email
                </label>
                <input
                  id="work-email"
                  name="workEmail"
                  type="email"
                  autoComplete="email"
                  className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="phone-number"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Phone Number
                </label>
                <input
                  id="phone-number"
                  name="phoneNumber"
                  type="tel"
                  autoComplete="tel"
                  className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="requirement-type"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Requirement Type
              </label>
              <select
                id="requirement-type"
                name="requirementType"
                className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                defaultValue=""
              >
                <option value="" disabled>
                  Select an option
                </option>
                <option value="hardware">Hardware supply</option>
                <option value="data-centre">Data centre infrastructure</option>
                <option value="software">Software licensing</option>
                <option value="managed-services">Managed IT services</option>
                <option value="general">General procurement enquiry</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-[10px] bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
              >
                Send Enquiry
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}


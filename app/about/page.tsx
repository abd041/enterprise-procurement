import type { Metadata } from "next";
import Image from "next/image";
import { HeroSection, CTASection, CardGrid } from "@/components";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About | Procurement-First IT Supplier for UK + EU",
  description:
    "Procurement-first enterprise IT supplier with UK and Germany delivery capability. Tender governance, supply assurance, install coordination and support.",
  path: "/about",
});

const HERO_BACKGROUND =
  "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1920&q=85";

const OPERATING_MODEL_CARDS = [
  {
    title: "United Kingdom",
    description: "Nationwide delivery and deployment operations.",
    icon: (
      <svg className="h-9 w-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0h.5a2.5 2.5 0 002.5-2.5V3.935M12 12a4 4 0 01-4 4 4 4 0 01-4-4M3 12h18" />
      </svg>
    ),
  },
  {
    title: "Western Europe",
    description: "Cross-border supply coordination.",
    icon: (
      <svg className="h-9 w-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9a9 9 0 009 9" />
      </svg>
    ),
  },
  {
    title: "Germany",
    description: "Team presence for large-scale rollout execution and support coordination.",
    icon: (
      <svg className="h-9 w-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" />
      </svg>
    ),
  },
];

const RISK_FEATURES = [
  {
    title: "Single accountable supplier for supply + install coordination + support",
    description: "One point of ownership across supply, installation and ongoing support.",
  },
  {
    title: "Tender-ready documentation packs and compliance evidence",
    description: "Prepared packs and evidence aligned to framework and tender requirements.",
  },
  {
    title: "Controlled delivery reporting and acceptance sign-off",
    description: "Structured reporting and formal sign-off at key delivery milestones.",
  },
  {
    title: "Supply chain transparency and substitution governance",
    description: "Visibility and governance over supply chain and any substitution decisions.",
  },
  {
    title: "Support options aligned to operational continuity",
    description: "SLA and support structures designed for business continuity.",
  },
];

const OPERATING_MODEL_ITEMS = [
  {
    title: "Bid Management Office",
    description: "Structured tender methodology.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: "Mobilisation Planning",
    description: "Timelines, workstreams, governance and reporting.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Commercial Scheduling",
    description: "Pricing schedules aligned to tender templates.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Deployment Governance",
    description: "Multi-site rollout and cross-border deployment control.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" />
      </svg>
    ),
  },
  {
    title: "Service Operations",
    description: "Escalation paths, SLA structures and reporting.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

function CheckIcon() {
  return (
    <svg className="h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

const CARD_STYLE =
  "rounded-[12px] border border-slate-200/80 bg-white p-7 transition-all duration-300 ease-out hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900/50 dark:border-slate-700";
const CARD_SHADOW = { boxShadow: "0 12px 30px rgba(0,0,0,0.08)" };

export default function About() {
  return (
    <>
      <HeroSection
        title="About Our Company"
        subtitle="We are an enterprise IT procurement and cybersecurity solutions provider supporting organisations across the UK and Europe. Our team combines deep expertise in enterprise technology infrastructure, cybersecurity architecture and procurement governance. With extensive industry experience, we help organisations deploy secure and scalable technology solutions while maintaining strong compliance and operational resilience."
        primaryAction={{ label: "Book an Executive Procurement Call", href: "/book" }}
        backgroundImageUrl={HERO_BACKGROUND}
        heroSize="large"
      />

      {/* Section 2: UK + Western Europe Operating Model */}
      <section className="py-[120px] bg-slate-50 dark:bg-slate-900/30" aria-labelledby="operating-model-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-start">
            <div className="max-w-[520px]">
              <h2 id="operating-model-title" className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
                UK + Western Europe Operating Model
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
                We operate with a clear UK and Western European footprint. Our model combines nationwide UK delivery and deployment capability with cross-border supply coordination and a dedicated Germany presence for large-scale rollout and support. This gives procurement teams a single, accountable supplier with the reach and governance required for complex, multi-site programmes.
              </p>
            </div>
            <div className="flex flex-col gap-8">
              {OPERATING_MODEL_CARDS.map((card) => (
                <div
                  key={card.title}
                  className={`${CARD_STYLE} flex gap-5`}
                  style={CARD_SHADOW}
                >
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300" aria-hidden>
                    {card.icon}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white sm:text-2xl">{card.title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-400">{card.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: How We Reduce Procurement Risk */}
      <section className="py-[120px]" aria-labelledby="risk-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 id="risk-title" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            How We Reduce Procurement Risk
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            We structure our delivery and documentation to give buyers and evaluators clear assurance.
          </p>
          <div className="mx-auto mt-14 grid max-w-4xl gap-x-12 gap-y-7 sm:mt-16 sm:grid-cols-2 lg:gap-x-16">
            {RISK_FEATURES.map((feature, index) => (
              <div key={index} className="flex gap-4 sm:gap-5 transition-all duration-300 ease-out">
                <span className="mt-0.5 flex shrink-0" aria-hidden><CheckIcon /></span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-semibold leading-snug text-slate-900 dark:text-white">{feature.title}</h3>
                  <p className="mt-2 text-base leading-[1.7] text-slate-600 dark:text-slate-400">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Enterprise Operating Model */}
      <section className="py-[120px] bg-slate-50 dark:bg-slate-900/30" aria-labelledby="enterprise-model-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 id="enterprise-model-title" className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
            Enterprise Operating Model (Built for evaluation)
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            Our operating model is designed to meet the evaluation criteria of large procurement programmes.
          </p>
          <CardGrid columns={3} gap="lg" className="mt-14 gap-8 sm:mt-16">
            {OPERATING_MODEL_ITEMS.map((item) => (
              <div
                key={item.title}
                className={`${CARD_STYLE} flex min-h-[140px] flex-col`}
                style={CARD_SHADOW}
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#2563eb] dark:bg-slate-800 dark:text-blue-400" aria-hidden>
                  {item.icon}
                </span>
                <h3 className="mt-5 text-xl font-semibold text-slate-900 dark:text-white sm:text-2xl">{item.title}</h3>
                <p className="mt-2 flex-1 text-base leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p>
              </div>
            ))}
          </CardGrid>
        </div>
      </section>

      {/* Section 5: Enterprise Delivery Visual */}
      <section className="py-[120px]" aria-labelledby="delivery-visual-title">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div className="relative h-[280px] overflow-hidden rounded-2xl bg-slate-200 shadow-[0_12px_30px_rgba(0,0,0,0.08)] dark:bg-slate-800 sm:h-[340px]">
              <Image
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="max-w-[520px]">
              <h2 id="delivery-visual-title" className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[36px]">
                Built for Large Procurement Programmes
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
                Our enterprise delivery model is built to support large, multi-site and cross-border procurement programmes. We combine structured governance, supply chain assurance and service continuity so that evaluators and contract managers see a single, accountable supplier with the capability to deliver at scale.
              </p>
              <ul className="mt-6 space-y-4" role="list">
                {[
                  "Structured governance and sign-off at key milestones",
                  "Supply chain visibility and substitution governance",
                  "Multi-site and cross-border deployment coordination",
                  "SLA and escalation paths aligned to operational continuity",
                  "Audit-ready documentation and reporting",
                ].map((bullet, i) => (
                  <li key={i} className="flex gap-3 text-base leading-[1.8] text-slate-600 dark:text-slate-400">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" aria-hidden />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Final CTA */}
      <CTASection
        title="Ready to Submit Your Tender?"
        description="Upload your tender pack for rapid review by our procurement desk."
        primaryAction={{ label: "Submit Tender Pack", href: "/tenders" }}
        secondaryAction={{ label: "Book Procurement Call", href: "/book" }}
        variant="gradient"
        size="large"
      />
    </>
  );
}

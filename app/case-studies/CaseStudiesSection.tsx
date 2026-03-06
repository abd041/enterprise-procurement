"use client";

import { useState } from "react";
import { CardGrid } from "@/components";

export type CaseStudyCategory =
  | "multi-site"
  | "infrastructure-refresh"
  | "data-centre"
  | "long-term-support";

export interface CaseStudyItem {
  id: string;
  category: CaseStudyCategory;
  title: string;
  challenge: string;
  approach: string;
  delivered: string;
  assurance: string;
  result: string;
}

const FILTERS: { value: "" | CaseStudyCategory; label: string }[] = [
  { value: "", label: "All" },
  { value: "multi-site", label: "Multi-Site Deployments" },
  { value: "infrastructure-refresh", label: "Infrastructure Refresh" },
  { value: "data-centre", label: "Data Centre Procurement" },
  { value: "long-term-support", label: "Long-Term Support" },
];

interface CaseStudiesSectionProps {
  caseStudies: CaseStudyItem[];
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
      {children}
    </span>
  );
}

export function CaseStudiesSection({ caseStudies }: CaseStudiesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<"" | CaseStudyCategory>("");

  const filtered =
    activeFilter === ""
      ? caseStudies
      : caseStudies.filter((c) => c.category === activeFilter);

  return (
    <section className="py-[120px]" aria-labelledby="case-studies-title">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <h2
          id="case-studies-title"
          className="text-center text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-[36px]"
        >
          Case Studies
        </h2>

        {/* Filter bar */}
        <div className="mt-10 flex flex-wrap justify-center gap-2 sm:mt-12 sm:gap-3">
          {FILTERS.map((filter) => (
            <button
              key={filter.value || "all"}
              type="button"
              onClick={() => setActiveFilter(filter.value)}
              className={`rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-200 ease-out sm:px-5 ${
                activeFilter === filter.value
                  ? "bg-slate-900 text-white shadow-md dark:bg-white dark:text-slate-900"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Case study grid */}
        <CardGrid columns={3} gap="lg" className="mt-12 gap-8 sm:mt-14">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col rounded-[14px] border border-slate-200/80 bg-white p-[22px] transition-all duration-[0.25s] ease-out hover:-translate-y-1.5 hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 sm:p-[30px]"
              style={{ boxShadow: "0 14px 36px rgba(0,0,0,0.08)" }}
            >
              <h3 className="text-[22px] font-semibold tracking-tight text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <div className="mt-5 space-y-4">
                <div>
                  <Label>Challenge</Label>
                  <p className="mt-1 text-sm leading-[1.7] text-[#6b7280] dark:text-slate-400">
                    {item.challenge}
                  </p>
                </div>
                <div>
                  <Label>Approach</Label>
                  <p className="mt-1 text-sm leading-[1.7] text-[#6b7280] dark:text-slate-400">
                    {item.approach}
                  </p>
                </div>
                <div>
                  <Label>Delivered</Label>
                  <p className="mt-1 text-sm leading-[1.7] text-[#6b7280] dark:text-slate-400">
                    {item.delivered}
                  </p>
                </div>
                <div>
                  <Label>Assurance</Label>
                  <p className="mt-1 text-sm leading-[1.7] text-[#6b7280] dark:text-slate-400">
                    {item.assurance}
                  </p>
                </div>
                <div>
                  <Label>Result</Label>
                  <p className="mt-1 text-sm font-medium leading-[1.7] text-slate-700 dark:text-slate-300">
                    {item.result}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </CardGrid>
      </div>
    </section>
  );
}

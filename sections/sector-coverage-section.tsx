import { SectorGrid } from "@/components/sector-grid";
import type { SectorItem } from "@/components/sector-grid";

const ICON_CLASS = "h-7 w-7";

const SECTORS: SectorItem[] = [
  {
    title: "Education",
    description:
      "IT supply, infrastructure and support for schools, colleges and universities—framework-aligned delivery.",
    href: "/sectors",
    icon: (
      <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    title: "NHS & Healthcare",
    description:
      "Healthcare procurement with clinical and data governance—supply and support for NHS trusts UK-wide.",
    href: "/sectors",
    icon: (
      <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: "Public Sector",
    description:
      "Government and public body procurement—compliant frameworks and tender response for central and local government.",
    href: "/sectors",
    icon: (
      <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" />
      </svg>
    ),
  },
  {
    title: "Financial Services",
    description:
      "Secure, regulated procurement for banks and financial institutions—governance and continuity built in.",
    href: "/sectors",
    icon: (
      <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export interface SectorCoverageSectionProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

/**
 * Sector coverage section: 4 cards (Education, NHS & Healthcare, Public Sector, Financial Services).
 */
export function SectorCoverageSection({
  title = "Sector Coverage",
  subtitle = "We support buyers across education, healthcare, public sector and financial services with sector-specific expertise and framework-ready delivery.",
  className = "",
}: SectorCoverageSectionProps) {
  return (
    <SectorGrid
      title={title}
      subtitle={subtitle}
      sectors={SECTORS}
      columns={4}
      className={className}
    />
  );
}

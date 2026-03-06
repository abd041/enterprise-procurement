import { ServiceGrid } from "@/components/service-grid";
import type { ServiceItem } from "@/components/service-grid";

const ICON_CLASS = "h-6 w-6";

const SERVICES: ServiceItem[] = [
  {
    title: "Workplace & End-User",
    description:
      "Devices, displays and workplace IT—supply, installation and support across your estate.",
    href: "/hardware",
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    icon: (
      <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Infrastructure & Networking",
    description:
      "Servers, storage, switches and cabling—supply, install and coordinate with full project delivery.",
    href: "/hardware",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    icon: (
      <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
  },
  {
    title: "Data Centre Infrastructure",
    description:
      "Data centre hardware, power, cooling and connectivity—supply and coordination for colocation and on-premise.",
    href: "/data-centre",
    imageUrl: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
    icon: (
      <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" />
      </svg>
    ),
  },
  {
    title: "Software & Licensing",
    description:
      "Enterprise software licensing, subscriptions and SAM—procurement, true-ups and compliance support.",
    href: "/software",
    imageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
    icon: (
      <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
];

export interface WhatWeSupplySectionProps {
  subtitle?: string;
  className?: string;
}

/**
 * Service grid section: What We Supply, Install Coordinate and Support (4 cards with icons).
 */
export function WhatWeSupplySection({
  subtitle = "End-to-end supply, installation coordination and long-term support across workplace, infrastructure, data centre and software.",
  className = "",
}: WhatWeSupplySectionProps) {
  return (
    <ServiceGrid
      title="What We Supply, Install Coordinate and Support"
      subtitle={subtitle}
      services={SERVICES}
      columns={4}
      gap="large"
      className={className}
    />
  );
}

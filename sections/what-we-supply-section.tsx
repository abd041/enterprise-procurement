import { ServiceGrid } from "@/components/service-grid";
import type { ServiceItem } from "@/components/service-grid";

const ICON_CLASS = "h-6 w-6";

const SERVICES: ServiceItem[] = [
  {
    title: "Enterprise Hardware Procurement",
    description:
      "Supply of enterprise-grade laptops, workstations, servers and networking infrastructure sourced through trusted global technology vendors.",
    href: "/hardware",
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    icon: (
      <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Cybersecurity Solutions",
    description:
      "Security architecture consulting, vulnerability management and compliance support for organisations operating in complex digital environments.",
    href: "/compliance",
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    icon: (
      <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "IT Infrastructure & Cloud",
    description:
      "Design and implementation of secure hybrid and cloud infrastructure platforms.",
    href: "/data-centre",
    imageUrl: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
    icon: (
      <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h3m-3 4h3m4-4h3m-3 4h3" />
      </svg>
    ),
  },
  {
    title: "Device Lifecycle Management",
    description:
      "Complete lifecycle support including device rollout, asset management, refresh programmes and secure end-of-life disposal.",
    href: "/lifecycle",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    icon: (
      <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    title: "Managed IT Services",
    description:
      "Ongoing IT support including monitoring, infrastructure management and security operations.",
    href: "/services",
    imageUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
    icon: (
      <svg className={ICON_CLASS} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
];

export interface WhatWeSupplySectionProps {
  subtitle?: string;
  className?: string;
}

/**
 * Enterprise Technology Services section: 5 service cards with icons.
 */
export function WhatWeSupplySection({
  subtitle = "Our team delivers technology solutions designed for large-scale enterprise environments and structured procurement programmes.",
  className = "",
}: WhatWeSupplySectionProps) {
  return (
    <ServiceGrid
      title="Enterprise Technology Services"
      subtitle={subtitle}
      services={SERVICES}
      columns={3}
      gap="large"
      className={className}
    />
  );
}

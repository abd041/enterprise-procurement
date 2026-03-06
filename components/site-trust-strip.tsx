import { TrustStrip } from "./trust-strip";

const SITE_TRUST_ITEMS = [
  { label: "Bid Office" },
  { label: "DC Solutions" },
  { label: "Deployment Ops" },
  { label: "Service Desk" },
  { label: "Compliance" },
] as const;

export interface SiteTrustStripProps {
  title?: string;
  className?: string;
  variant?: "default" | "bordered" | "muted";
}

/**
 * Sitewide trust strip displaying: Bid Office, DC Solutions, Deployment Ops, Service Desk, Compliance.
 */
export function SiteTrustStrip({
  title,
  className = "",
  variant = "default",
}: SiteTrustStripProps = {}) {
  return (
    <TrustStrip
      title={title}
      items={[...SITE_TRUST_ITEMS]}
      variant={variant}
      className={className}
    />
  );
}

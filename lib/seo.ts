import type { Metadata } from "next";

const SITE_NAME = "Enterprise Procurement";
const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://enterprise-procurement.example.com";

export interface PageSEOProps {
  title: string;
  description: string;
  path: string;
  /** Optional override for full og:image URL */
  image?: string;
}

/**
 * Builds SEO metadata with OpenGraph for a page.
 * Optimised for enterprise IT procurement keywords.
 */
export function createPageMetadata({
  title,
  description,
  path,
  image,
}: PageSEOProps): Metadata {
  const url = `${BASE_URL}${path}`;
  const ogImage = image || `${BASE_URL}/og-default.png`;

  return {
    title,
    description,
    keywords: [
      "enterprise IT procurement",
      "data centre procurement",
      "tender response",
      "UK procurement",
      "framework procurement",
      "public sector procurement",
      "NHS procurement",
      "IT supply",
      "procurement support",
    ],
    openGraph: {
      type: "website",
      locale: "en_GB",
      url,
      siteName: SITE_NAME,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: { canonical: url },
  };
}

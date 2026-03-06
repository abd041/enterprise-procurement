import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://enterprise-procurement.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default:
      "Enterprise IT & Data Centre Procurement | UK & Western Europe Tenders",
    template: "%s | Enterprise Procurement",
  },
  description:
    "Enterprise-grade IT procurement, tender response and data centre supply for UK and Western Europe. Framework-ready packs, 4-hour response and compliance support.",
  keywords: [
    "enterprise IT procurement",
    "data centre procurement",
    "tender response",
    "UK procurement",
    "framework procurement",
    "IT supply",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Enterprise Procurement",
    title: "Enterprise IT & Data Centre Procurement | UK & Western Europe Tenders",
    description:
      "Enterprise-grade IT procurement, tender response and data centre supply. Framework-ready packs and 4-hour response.",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-100 focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-white focus:outline-none dark:focus:bg-white dark:focus:text-slate-900"
        >
          Skip to main content
        </a>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main id="main-content" className="flex-1" role="main">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

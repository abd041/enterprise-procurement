"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/sectors", label: "Sectors" },
  { href: "/hardware", label: "Hardware" },
  { href: "/data-centre", label: "Data Centre" },
  { href: "/software", label: "Software" },
  { href: "/services", label: "Services" },
  { href: "/tenders", label: "Tenders" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
] as const;

const PRIMARY_CTAS = [
  { href: "/contact", label: "Request Capability Statement" },
  { href: "/book", label: "Book Introduction Call" },
];

const REQUEST_PACKS = { href: "/contact", label: "Request Supplier Information" };

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navDropdownOpen, setNavDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navDropdownRef = useRef<HTMLDivElement>(null);

  // Subtle shadow when page is scrolled
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close desktop dropdown on click outside or Escape
  useEffect(() => {
    if (!navDropdownOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (navDropdownRef.current && !navDropdownRef.current.contains(e.target as Node)) {
        setNavDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNavDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [navDropdownOpen]);

  return (
    <header
      role="banner"
      className={`sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur transition-shadow duration-200 supports-backdrop-filter:bg-white/80 dark:border-slate-800 dark:bg-slate-950/95 dark:supports-backdrop-filter:bg-slate-950/80 ${scrolled ? "shadow-[0_1px_12px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_12px_rgba(0,0,0,0.2)]" : ""}`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-2 px-4 py-4 sm:px-6 sm:py-5 lg:gap-4 lg:px-8 lg:py-5">
        {/* Logo - always visible */}
        <Link
          href="/"
          className="shrink-0 text-base font-semibold tracking-tight text-slate-900 dark:text-white sm:text-lg"
        >
          Enterprise Procurement
        </Link>

        {/* Desktop: Nav dropdown + CTA buttons */}
        <div className="hidden shrink-0 flex-wrap items-center justify-end gap-2 lg:flex lg:gap-3" ref={navDropdownRef}>
          <div className="relative w-fit">
            <button
              type="button"
              onClick={() => setNavDropdownOpen((o) => !o)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md px-3 py-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              aria-expanded={navDropdownOpen}
              aria-haspopup="true"
              aria-label="Open navigation menu"
            >
              <svg
                className="h-5 w-5 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span className="text-sm font-medium">Menu</span>
              <svg
                className={`h-4 w-4 shrink-0 transition-transform ${navDropdownOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div
              className={`absolute left-0 top-full z-50 mt-2 min-w-[220px] rounded-2xl border border-slate-200/90 bg-white py-2 shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-[opacity,transform] duration-200 ease-out dark:border-slate-700/80 dark:bg-slate-900 dark:shadow-[0_4px_24px_rgba(0,0,0,0.25)] ${navDropdownOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"}`}
              role="menu"
              style={{ width: "max-content" }}
              aria-hidden={!navDropdownOpen}
            >
                <div className="space-y-1 px-2 py-2">
                  {NAV_LINKS.map(({ href, label }) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setNavDropdownOpen(false)}
                      className="block whitespace-nowrap rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800/80 dark:hover:text-white"
                      role="menuitem"
                    >
                      {label}
                    </Link>
                  ))}
                  <div className="my-1.5 border-t border-slate-200 dark:border-slate-700" role="separator" />
                  <Link
                    href={REQUEST_PACKS.href}
                    onClick={() => setNavDropdownOpen(false)}
                    className="block whitespace-nowrap rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800/80 dark:hover:text-white"
                    role="menuitem"
                  >
                    {REQUEST_PACKS.label}
                  </Link>
                </div>
              </div>
          </div>
          <Link
            href={PRIMARY_CTAS[0].href}
            className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
          >
            {PRIMARY_CTAS[0].label}
          </Link>
          <Link
            href={PRIMARY_CTAS[1].href}
            className="rounded-xl border-2 border-slate-300 bg-transparent px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-800"
          >
            {PRIMARY_CTAS[1].label}
          </Link>
        </div>

        {/* Mobile/tablet: Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((o) => !o)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile / tablet dropdown panel */}
      {mobileMenuOpen && (
        <div
          className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 lg:hidden"
          role="dialog"
          aria-label="Navigation menu"
        >
          <nav className="mx-auto max-w-[1200px] space-y-0 px-4 py-4 sm:px-6" aria-label="Main">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {label}
              </Link>
            ))}
            <Link
              href={REQUEST_PACKS.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {REQUEST_PACKS.label}
            </Link>
            <div className="mt-4 flex flex-col gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
              <Link
                href={PRIMARY_CTAS[0].href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl bg-slate-900 px-4 py-3.5 text-center text-sm font-bold text-white shadow-md dark:bg-white dark:text-slate-900"
              >
                {PRIMARY_CTAS[0].label}
              </Link>
              <Link
                href={PRIMARY_CTAS[1].href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl border-2 border-slate-300 bg-transparent px-4 py-3 text-center text-sm font-semibold text-slate-700 dark:border-slate-600 dark:text-slate-200"
              >
                {PRIMARY_CTAS[1].label}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

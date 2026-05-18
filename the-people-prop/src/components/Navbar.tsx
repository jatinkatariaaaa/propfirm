"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { IconMark } from "./IconMark";

const NAV_LINKS = [
  { href: "/challenges", label: "Challenges" },
  { href: "/rules", label: "Rules" },
  { href: "/referral", label: "Referrals" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 transition-all duration-300 bg-[var(--paper)]/80 backdrop-blur-md border-b border-transparent">
      <nav className="mx-auto max-w-7xl px-5 md:px-8 h-16 md:h-[72px] flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          aria-label="The People Prop home"
          className="inline-flex items-center gap-2.5 group"
        >
          <IconMark className="shrink-0" />
          <span className="font-medium text-[14px] tracking-[0.02em] text-[var(--ink-950)]">
            The People Prop
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="relative px-3.5 py-2 text-[14px] transition-colors rounded-full text-[var(--ink-500)] hover:text-[var(--ink-950)]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-2">
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-2 font-medium text-sm rounded-full h-9 px-4 text-[var(--ink-700)] hover:text-[var(--ink-950)] hover:bg-[var(--ink-50)] transition-all duration-200"
          >
            Sign In
          </Link>
          <Link
            href="/challenges"
            className="inline-flex items-center justify-center gap-2 font-medium text-sm rounded-full h-9 px-4 bg-[var(--ink-950)] text-white hover:bg-[var(--ink-900)] shadow-[0_8px_24px_-12px_rgba(11,15,26,0.45)] active:scale-[0.985] transition-all duration-200"
          >
            Get Funded
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden grid place-items-center w-10 h-10 rounded-full border border-[var(--border-strong)] bg-white text-[var(--ink-950)]"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[var(--paper)] border-t border-[var(--border)] px-5 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-[15px] text-[var(--ink-700)] hover:text-[var(--ink-950)] rounded-lg hover:bg-[var(--ink-50)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 flex flex-col gap-2">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center h-11 rounded-full border border-[var(--border-strong)] text-[var(--ink-950)] font-medium text-[14px]"
            >
              Sign In
            </Link>
            <Link
              href="/challenges"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 h-11 rounded-full bg-[var(--ink-950)] text-white font-medium text-[14px]"
            >
              Get Funded
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

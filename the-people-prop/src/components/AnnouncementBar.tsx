"use client";

import { Sparkles } from "lucide-react";

const ANNOUNCEMENTS = [
  "Founders' Cohort opens July 1, 2026",
  "Use code FOUNDERS25 — 25% off launch pricing",
  "Up to $200,000 funded · 90% profit split",
  "Bi-weekly payouts · sub-24h processing",
  "Top 10 referrers get a $25K funded account",
];

export function AnnouncementBar() {
  // Duplicate for seamless loop
  const items = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS];

  return (
    <div
      className="relative bg-[var(--ink-950)] text-white border-b border-[var(--ink-900)] overflow-hidden"
      aria-label="Announcements"
    >
      {/* Fade edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-40 z-10"
        style={{ background: "linear-gradient(90deg, var(--ink-950), rgba(11,15,26,0))" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-40 z-10"
        style={{ background: "linear-gradient(-90deg, var(--ink-950), rgba(11,15,26,0))" }}
      />

      <div className="flex animate-marquee whitespace-nowrap py-2.5">
        {items.map((text, i) => (
          <span
            key={i}
            className="flex items-center gap-2 px-6 text-[11.5px] tracking-[0.04em] text-white/75"
          >
            <Sparkles
              className="w-3 h-3 text-[#D8F26B] shrink-0"
              strokeWidth={2.2}
              aria-hidden="true"
            />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

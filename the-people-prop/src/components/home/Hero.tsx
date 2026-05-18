"use client";

import Link from "next/link";
import { ArrowUpRight, ShieldCheck, TrendingUp, Zap, Check } from "lucide-react";
import { useEffect, useRef } from "react";

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = heroRef.current?.querySelectorAll("[data-animate]");
    if (!elements) return;
    elements.forEach((el, i) => {
      setTimeout(() => {
        (el as HTMLElement).style.opacity = "1";
        (el as HTMLElement).style.transform = "translateY(0)";
      }, i * 120);
    });
  }, []);

  return (
    <section className="relative pt-14 md:pt-20 pb-16 md:pb-24 overflow-hidden" ref={heroRef}>
      {/* Background grid */}
      <div aria-hidden="true" className="absolute inset-0 bg-grid bg-grid-fade opacity-60 pointer-events-none" />
      {/* Radial glow */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[520px] pointer-events-none"
        style={{ background: "radial-gradient(900px 380px at 70% -10%, rgba(14,124,92,0.10), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-16 items-center">
          {/* Left: copy */}
          <div>
            <div
              data-animate
              className="inline-flex items-center gap-2 chip chip-accent mb-6"
              style={{ opacity: 0, transform: "translateY(12px)", transition: "all 0.5s ease" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] pulse-dot" aria-hidden="true" />
              Founders&apos; Cohort · Launching July 1, 2026
            </div>

            <h1
              data-animate
              className="font-medium leading-[0.98] tracking-[-0.035em] text-[var(--ink-950)] text-[clamp(2.6rem,7vw,5.25rem)]"
              style={{ opacity: 0, transform: "translateY(16px)", transition: "all 0.5s ease" }}
            >
              Trade our capital.
              <br />
              Keep the <span className="word-serif">profits</span>.
            </h1>

            <p
              data-animate
              className="mt-7 max-w-xl text-[17px] md:text-[18px] leading-[1.55] text-[var(--ink-700)]"
              style={{ opacity: 0, transform: "translateY(12px)", transition: "all 0.5s ease" }}
            >
              The People Prop funds skilled traders up to{" "}
              <span className="text-[var(--ink-950)] font-medium">$200,000</span>. Pass one fair
              evaluation and keep up to{" "}
              <span className="text-[var(--ink-950)] font-medium">90%</span> of every dollar you
              earn — paid bi-weekly, in under 24 hours.
            </p>

            <div
              data-animate
              className="mt-9 flex flex-wrap items-center gap-3"
              style={{ opacity: 0, transform: "translateY(8px)", transition: "all 0.5s ease" }}
            >
              <Link
                href="#calculator"
                className="inline-flex items-center justify-center gap-2 font-medium h-[52px] px-7 text-[15px] rounded-full bg-[var(--accent)] text-white hover:bg-[var(--accent-700)] shadow-[0_8px_24px_-10px_rgba(14,124,92,0.55)] hover:shadow-[0_12px_30px_-10px_rgba(14,124,92,0.7)] active:scale-[0.985] transition-all duration-200"
              >
                Start Your Challenge
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="#how"
                className="inline-flex items-center justify-center gap-2 font-medium h-[52px] px-7 text-[15px] rounded-full bg-white text-[var(--ink-950)] border border-[var(--border-strong)] hover:border-[var(--ink-950)] hover:bg-[var(--paper-2)] transition-all duration-200"
              >
                How It Works
              </Link>
            </div>

            <ul
              data-animate
              className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-[13px] text-[var(--ink-500)]"
              style={{ opacity: 0, transition: "all 0.5s ease" }}
            >
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" strokeWidth={2.2} />
                <span>Regulated execution</span>
              </li>
              <li className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" strokeWidth={2.2} />
                <span>Up to 90% profit split</span>
              </li>
              <li className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" strokeWidth={2.2} />
                <span>Sub-24h payouts</span>
              </li>
            </ul>
          </div>

          {/* Right: equity card */}
          <div
            data-animate
            className="relative pb-16 md:pb-12"
            style={{ opacity: 0, transform: "translateY(24px)", transition: "all 0.5s ease" }}
          >
            <div className="surface-elevated p-6 md:p-7 relative overflow-hidden">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-[11px] tracking-eyebrow text-[var(--ink-400)] mb-1">
                    Funded Equity · Day 14
                  </p>
                  <p className="font-medium text-[30px] md:text-[34px] tabular-nums text-[var(--ink-950)] leading-none tracking-tight">
                    $112,420.82
                  </p>
                </div>
                <span className="chip chip-accent">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] pulse-dot" aria-hidden="true" />
                  +12.4%
                </span>
              </div>

              {/* Chart */}
              <div className="relative h-[180px] md:h-[200px]">
                <svg
                  viewBox="0 0 320 200"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="equityFill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#0E7C5C" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#0E7C5C" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {[40, 80, 120, 160].map((y) => (
                    <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="rgba(11,15,26,0.05)" strokeWidth="1" />
                  ))}
                  <path
                    d="M0,160 L20,150 L40,155 L60,138 L80,142 L100,120 L120,128 L140,108 L160,114 L180,92 L200,98 L220,76 L240,82 L260,60 L280,66 L300,44 L320,38 L320,200 L0,200 Z"
                    fill="url(#equityFill)"
                  />
                  <path
                    d="M0,160 L20,150 L40,155 L60,138 L80,142 L100,120 L120,128 L140,108 L160,114 L180,92 L200,98 L220,76 L240,82 L260,60 L280,66 L300,44 L320,38"
                    fill="none"
                    stroke="#0E7C5C"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="320" cy="38" r="4" fill="#0E7C5C" />
                  <circle cx="320" cy="38" r="9" fill="#0E7C5C" opacity="0.15" className="pulse-dot" />
                </svg>
              </div>

              {/* Stats row */}
              <div className="mt-5 pt-5 border-t border-[var(--border)] grid grid-cols-3 gap-3">
                <div>
                  <p className="text-[10.5px] tracking-eyebrow text-[var(--ink-400)] mb-1">Net P&L</p>
                  <p className="text-[14.5px] tabular-nums font-medium text-[var(--accent-700)]">+$12,420</p>
                </div>
                <div>
                  <p className="text-[10.5px] tracking-eyebrow text-[var(--ink-400)] mb-1">Drawdown used</p>
                  <p className="text-[14.5px] tabular-nums font-medium text-[var(--ink-950)]">1.2%</p>
                </div>
                <div>
                  <p className="text-[10.5px] tracking-eyebrow text-[var(--ink-400)] mb-1">Win rate</p>
                  <p className="text-[14.5px] tabular-nums font-medium text-[var(--ink-950)]">61%</p>
                </div>
              </div>
            </div>

            {/* Payout toast */}
            <div
              className="absolute bottom-0 md:-bottom-2 left-4 md:-left-10 surface-card pl-3 pr-4 py-2.5 flex items-center gap-3 z-10"
              style={{ boxShadow: "0 18px 40px -16px rgba(11,15,26,0.18)" }}
            >
              <span className="grid place-items-center w-9 h-9 rounded-full bg-[var(--accent)] text-white">
                <Check className="w-4 h-4" strokeWidth={3} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] tracking-eyebrow text-[var(--ink-400)] leading-tight">
                  Just paid · Lagos, NG
                </p>
                <p className="text-[14px] font-medium tabular-nums text-[var(--ink-950)] leading-tight mt-0.5">
                  +$8,420.00
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

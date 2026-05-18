"use client";

import Link from "next/link";
import { useState } from "react";
import { Tag, Copy, Lock, Plus, ShieldCheck } from "lucide-react";

type Program = "1-Step" | "2-Step" | "3-Step" | "Instant" | "Access";
type Platform = "MetaTrader 5" | "TradeLocker" | "Match-Trader" | "cTrader";
type AccountSize = 5 | 10 | 25 | 50 | 100 | 200 | 300 | 400;

interface ProgramConfig {
  label: string;
  badge?: string;
  description: string;
  profitTarget: string;
  tradingPeriod: string;
  minDays: string;
  maxDailyLoss: string;
  maxOverallLoss: string;
  profitSplit: string;
  payoutCycle: string;
  consistencyRule: string;
  eas: string;
}

const PROGRAMS: Record<Program, ProgramConfig> = {
  "1-Step": {
    label: "1-Step",
    badge: "POPULAR",
    description: "Fastest path to funded. Hit 10% in one phase.",
    profitTarget: "10% · $TARGET",
    tradingPeriod: "Unlimited",
    minDays: "5 per phase",
    maxDailyLoss: "4%",
    maxOverallLoss: "7%",
    profitSplit: "80% → 100%",
    payoutCycle: "Bi-weekly",
    consistencyRule: "30%",
    eas: "Allowed",
  },
  "2-Step": {
    label: "2-Step",
    description: "Two phases, lower fees. Phase 1: 8%, Phase 2: 5%.",
    profitTarget: "8% Phase 1 · 5% Phase 2",
    tradingPeriod: "Unlimited",
    minDays: "5 per phase",
    maxDailyLoss: "5%",
    maxOverallLoss: "10%",
    profitSplit: "80% → 90%",
    payoutCycle: "Bi-weekly",
    consistencyRule: "30%",
    eas: "Allowed",
  },
  "3-Step": {
    label: "3-Step",
    badge: "LOWEST FEE",
    description: "Three phases, lowest entry cost. 5% / 5% / 5%.",
    profitTarget: "5% per phase",
    tradingPeriod: "Unlimited",
    minDays: "3 per phase",
    maxDailyLoss: "5%",
    maxOverallLoss: "10%",
    profitSplit: "75% → 90%",
    payoutCycle: "Bi-weekly",
    consistencyRule: "None",
    eas: "Allowed",
  },
  Instant: {
    label: "Instant",
    badge: "NO EVALUATION",
    description: "Skip the evaluation. Start trading funded immediately.",
    profitTarget: "None",
    tradingPeriod: "Unlimited",
    minDays: "None",
    maxDailyLoss: "3%",
    maxOverallLoss: "6%",
    profitSplit: "70% → 80%",
    payoutCycle: "Monthly",
    consistencyRule: "None",
    eas: "Allowed",
  },
  Access: {
    label: "Access",
    badge: "NEW",
    description: "Pay after you pass. No upfront cost.",
    profitTarget: "10%",
    tradingPeriod: "Unlimited",
    minDays: "5",
    maxDailyLoss: "4%",
    maxOverallLoss: "8%",
    profitSplit: "75% → 90%",
    payoutCycle: "Bi-weekly",
    consistencyRule: "30%",
    eas: "Allowed",
  },
};

const SIZES: { size: AccountSize; price: number; disabled?: boolean }[] = [
  { size: 5, price: 59 },
  { size: 10, price: 99 },
  { size: 25, price: 199 },
  { size: 50, price: 309 },
  { size: 100, price: 529 },
  { size: 200, price: 979 },
  { size: 300, price: 0, disabled: true },
  { size: 400, price: 0, disabled: true },
];

const PLATFORMS: { name: Platform; subtitle: string; disabled?: boolean }[] = [
  { name: "MetaTrader 5", subtitle: "Industry standard" },
  { name: "TradeLocker", subtitle: "Web-first, no install" },
  { name: "Match-Trader", subtitle: "Modern UI, fast fills" },
  { name: "cTrader", subtitle: "Coming Q3 2026", disabled: true },
];

const ADD_ONS = [
  { id: "split100", label: "100% Profit Split", desc: "Upgrade your split from 80% to 100% from day one.", pct: 20 },
  { id: "payout", label: "Payout on Demand", desc: "Request your first payout any time after the funded phase begins.", pct: 20 },
  { id: "nomin", label: "No Min Trading Days", desc: "Remove the minimum-day requirement on the evaluation.", pct: 20 },
  { id: "retry", label: "Free Retry", desc: "One free re-attempt on the same account if you breach during evaluation.", pct: 25 },
];

export function ChallengeCalculator() {
  const [program, setProgram] = useState<Program>("1-Step");
  const [platform, setPlatform] = useState<Platform>("MetaTrader 5");
  const [size, setSize] = useState<AccountSize>(25);
  const [addOns, setAddOns] = useState<Set<string>>(new Set());
  const [copied, setCopied] = useState(false);

  const basePrice = SIZES.find((s) => s.size === size)?.price ?? 199;
  const addOnMultiplier = Array.from(addOns).reduce((acc, id) => {
    const ao = ADD_ONS.find((a) => a.id === id);
    return acc + (ao?.pct ?? 0) / 100;
  }, 0);
  const finalPrice = Math.round(basePrice * (1 + addOnMultiplier));

  const toggleAddOn = (id: string) => {
    setAddOns((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const copyCode = () => {
    navigator.clipboard.writeText("FOUNDERS25").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const cfg = PROGRAMS[program];
  const targetAmt = (size * 1000 * 0.1).toLocaleString();
  const profitTarget = cfg.profitTarget.replace("$TARGET", `$${targetAmt}`);

  const specs = [
    { label: "Account size", value: `$${(size * 1000).toLocaleString()}` },
    { label: "Trading period", value: cfg.tradingPeriod },
    { label: "Profit target", value: profitTarget },
    { label: "Max. daily loss", value: cfg.maxDailyLoss },
    { label: "Max. overall loss", value: cfg.maxOverallLoss },
    { label: "Min. trading days", value: cfg.minDays },
    { label: "Profit split", value: cfg.profitSplit, accent: true },
    { label: "Payout cycle", value: cfg.payoutCycle },
    { label: "Consistency rule", value: cfg.consistencyRule },
    { label: "Expert advisors", value: cfg.eas, icon: true },
  ];

  return (
    <section id="calculator" className="relative py-24 md:py-32">
      <div aria-hidden="true" className="absolute inset-0 bg-grid bg-grid-fade opacity-40 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10 md:mb-14">
          <div className="flex items-center gap-3 text-[11px] tracking-eyebrow font-medium mb-5 text-[var(--accent-700)]">
            <span className="h-px w-8 bg-[var(--accent)]/40" />
            Build Your Challenge
          </div>
          <h2 className="font-medium tracking-[-0.025em] text-[2.4rem] md:text-[3.25rem] lg:text-[3.75rem] text-[var(--ink-950)]">
            Choose your <span className="word-serif">trading</span> account.
          </h2>
          <p className="mt-5 text-base md:text-lg leading-relaxed max-w-2xl text-[var(--ink-500)]">
            Pick a program, account size, and platform. Specs and pricing update live as you customise.
          </p>
        </div>

        {/* Program tabs */}
        <div className="mx-auto mb-5 flex w-full max-w-3xl flex-wrap items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-white p-1.5 shadow-[0_2px_0_rgba(11,15,26,0.02)]">
          {(Object.keys(PROGRAMS) as Program[]).map((p) => {
            const cfg = PROGRAMS[p];
            const active = program === p;
            return (
              <button
                key={p}
                type="button"
                aria-pressed={active}
                onClick={() => setProgram(p)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 md:px-5 py-2 text-[13px] md:text-[13.5px] font-medium transition-colors ${
                  active
                    ? "bg-[#D8F26B] text-[var(--ink-950)]"
                    : "text-[var(--ink-700)] hover:text-[var(--ink-950)]"
                }`}
              >
                {cfg.label}
                {cfg.badge && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[9px] tracking-eyebrow font-semibold ${
                      active
                        ? "bg-[var(--ink-950)] text-[#D8F26B]"
                        : "bg-[var(--accent-50)] text-[var(--accent-700)]"
                    }`}
                  >
                    {cfg.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Promo bar */}
        <div className="mx-auto mb-10 flex w-full max-w-3xl items-center justify-center gap-3 rounded-full bg-[var(--ink-950)] px-5 py-3 text-[12.5px] text-white/85">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.18em] text-white/55">
            <Tag className="w-3 h-3" aria-hidden="true" strokeWidth={2.5} />
            Founders&apos; cohort
          </span>
          <span className="hidden sm:block h-3 w-px bg-white/15" />
          <span>
            <span className="text-[#D8F26B] font-medium">25% off</span> + free retry add-on
          </span>
          <span className="h-3 w-px bg-white/15" />
          <button
            type="button"
            onClick={copyCode}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11.5px] font-mono tracking-wider text-white hover:bg-white/15 transition-colors"
            aria-label="Copy promo code"
          >
            {copied ? "Copied!" : "Code: FOUNDERS25"}
            <Copy className="w-3 h-3" aria-hidden="true" strokeWidth={2.5} />
          </button>
        </div>

        {/* 3-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[180px_1fr_minmax(0,420px)] gap-5 lg:gap-6 items-start">
          {/* Platform picker */}
          <div className="surface-card rounded-2xl p-5">
            <p className="text-[11px] tracking-eyebrow font-medium text-[var(--ink-500)] mb-3 flex items-center gap-2">
              <span className="h-px w-5 bg-[var(--border-strong)]" aria-hidden="true" />
              Choose a platform
            </p>
            <div className="space-y-2">
              {PLATFORMS.map((p) => {
                const active = platform === p.name && !p.disabled;
                return (
                  <button
                    key={p.name}
                    type="button"
                    aria-pressed={active}
                    disabled={p.disabled}
                    onClick={() => !p.disabled && setPlatform(p.name)}
                    className={`relative w-full rounded-xl border px-3.5 py-3 text-left transition-all ${
                      p.disabled
                        ? "opacity-55 cursor-not-allowed border-[var(--border)] bg-white"
                        : active
                        ? "border-[var(--ink-950)] bg-[var(--ink-950)] text-white"
                        : "border-[var(--border)] bg-white hover:border-[var(--ink-950)]"
                    }`}
                  >
                    <span className={`block text-[13px] font-medium ${active ? "text-white" : "text-[var(--ink-950)]"}`}>
                      {p.name}
                    </span>
                    <span className={`block text-[11px] mt-0.5 ${active ? "text-white/55" : "text-[var(--ink-500)]"}`}>
                      {p.subtitle}
                    </span>
                    {p.disabled && (
                      <Lock className="absolute top-3 right-3 w-3.5 h-3.5 text-[var(--ink-400)]" aria-hidden="true" strokeWidth={2.2} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size + add-ons */}
          <div className="surface-card rounded-2xl p-5">
            <p className="text-[11px] tracking-eyebrow font-medium text-[var(--ink-500)] mb-3 flex items-center gap-2">
              <span className="h-px w-5 bg-[var(--border-strong)]" aria-hidden="true" />
              Choose account size
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-2.5">
              {SIZES.map(({ size: s, price, disabled }) => {
                const active = size === s && !disabled;
                return (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={active}
                    disabled={disabled}
                    onClick={() => !disabled && setSize(s)}
                    className={`relative rounded-xl border px-3 py-3.5 text-center transition-all duration-200 ${
                      disabled
                        ? "opacity-35 cursor-not-allowed border-[var(--border)] bg-white text-[var(--ink-950)]"
                        : active
                        ? "border-[#0E7C5C] bg-[var(--accent-50)] text-[var(--ink-950)] shadow-[0_8px_22px_-14px_rgba(14,124,92,0.55)]"
                        : "border-[var(--border)] bg-white text-[var(--ink-950)] hover:border-[var(--ink-950)]"
                    }`}
                  >
                    <span className="block font-medium text-[15px] md:text-[17px] tabular-nums tracking-tight">
                      ${s}K
                    </span>
                    <span className={`block text-[10.5px] mt-0.5 tabular-nums ${active ? "text-[var(--accent-700)] font-medium" : disabled ? "text-[var(--ink-400)]" : "text-[var(--ink-500)]"}`}>
                      {disabled ? "n/a" : `from $${price}`}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Add-ons */}
            <div className="mt-6">
              <p className="text-[11px] tracking-eyebrow font-medium text-[var(--ink-500)] mb-3 flex items-center gap-2">
                <span className="h-px w-5 bg-[var(--border-strong)]" aria-hidden="true" />
                Optional add-ons
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ADD_ONS.map((ao) => {
                  const active = addOns.has(ao.id);
                  return (
                    <button
                      key={ao.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleAddOn(ao.id)}
                      className={`group relative rounded-xl border p-3 text-left transition-all ${
                        active
                          ? "border-[var(--ink-950)] bg-[var(--ink-50)]"
                          : "border-[var(--border)] bg-white hover:border-[var(--ink-950)]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[13px] font-medium leading-tight text-[var(--ink-950)]">{ao.label}</p>
                          <p className="text-[11.5px] mt-1 leading-snug text-[var(--ink-500)]">{ao.desc}</p>
                        </div>
                        <span
                          className={`shrink-0 grid place-items-center w-5 h-5 rounded-md border transition-colors ${
                            active
                              ? "border-[var(--ink-950)] bg-[var(--ink-950)]"
                              : "border-[var(--border-strong)] bg-white"
                          }`}
                        >
                          <Plus className={`w-3 h-3 ${active ? "text-white rotate-45" : "text-[var(--ink-500)]"} transition-transform`} aria-hidden="true" strokeWidth={2.5} />
                        </span>
                      </div>
                      <span className="absolute top-3 right-9 text-[10.5px] font-medium tabular-nums text-[var(--accent-700)]">
                        +{ao.pct}%
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Summary card */}
          <div className="lg:sticky lg:top-24">
            <div className="surface-elevated rounded-2xl overflow-hidden">
              {/* Header */}
              <div className="px-5 md:px-6 pt-5 md:pt-6 pb-4 border-b border-[var(--border)] bg-[var(--paper)]">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="chip chip-accent">
                    <span className="pulse-dot w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                    Live configuration
                  </span>
                  <span className="text-[11px] tracking-eyebrow text-[var(--ink-400)]">{program}</span>
                </div>
                <p className="text-[12.5px] text-[var(--ink-500)]">{cfg.description}</p>
              </div>

              {/* Specs */}
              <ul className="px-5 md:px-6 py-4 divide-y divide-[var(--border)]">
                {specs.map(({ label, value, accent, icon }) => (
                  <li key={label} className="flex items-baseline gap-2 py-2.5">
                    <span className="text-[13px] text-[var(--ink-600)] shrink-0">{label}</span>
                    <span
                      className="flex-1 h-px translate-y-[6px] opacity-90"
                      style={{
                        backgroundImage: "radial-gradient(circle, rgba(11,15,26,0.22) 1px, transparent 1.2px)",
                        backgroundSize: "6px 1px",
                        backgroundRepeat: "repeat-x",
                      }}
                      aria-hidden="true"
                    />
                    <span
                      className={`inline-flex items-center gap-1.5 tabular-nums shrink-0 font-medium text-[13.5px] ${
                        accent ? "text-[var(--accent-700)]" : "text-[var(--ink-950)]"
                      }`}
                    >
                      {value}
                      {icon && (
                        <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-700)]" aria-hidden="true" strokeWidth={2.4} />
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Price + CTA */}
              <div className="px-5 md:px-6 py-4 border-t border-[var(--border)] bg-[var(--paper)]">
                <div className="flex items-end justify-between gap-3 mb-3">
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.2em] text-[var(--ink-500)] mb-0.5">
                      Average payout
                    </p>
                    <p className="text-[14px] font-medium text-[var(--ink-950)] tabular-nums">
                      ${Math.round(size * 1000 * 0.08).toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10.5px] uppercase tracking-[0.2em] text-[var(--ink-500)] mb-0.5">
                      One-time fee
                    </p>
                    <div className="font-medium text-[26px] md:text-[28px] tabular-nums leading-none tracking-tight text-[var(--ink-950)]">
                      ${finalPrice}
                    </div>
                  </div>
                </div>

                <Link
                  href={`/challenges#${program.toLowerCase().replace(" ", "-")}-${size}000`}
                  className="inline-flex items-center justify-center gap-2 font-medium h-[52px] px-7 text-[15px] rounded-full w-full bg-[var(--accent)] text-white hover:bg-[var(--accent-700)] shadow-[0_8px_24px_-10px_rgba(14,124,92,0.55)] hover:shadow-[0_12px_30px_-10px_rgba(14,124,92,0.7)] active:scale-[0.985] transition-all duration-200"
                >
                  Get Funded ${size}K
                </Link>

                <div className="mt-3 flex items-center justify-center gap-3 opacity-60">
                  {["Visa", "Mastercard", "Apple Pay", "Google Pay", "Crypto"].map((m) => (
                    <span key={m} className="text-[10.5px] uppercase tracking-[0.15em] text-[var(--ink-500)]">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bullets */}
            <ul className="mt-4 grid grid-cols-1 gap-1.5 text-[12.5px] text-[var(--ink-600)]">
              {["One phase, one target", "100% split add-on available", "Free retry on first breach"].map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <svg className="w-3.5 h-3.5 text-[var(--accent-700)] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

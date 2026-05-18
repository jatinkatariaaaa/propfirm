import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "Challenges",
  description:
    "Five paths to a funded account: 1-Step, 2-Step, 3-Step, Instant Funded, and Pay-After-You-Pass. Sizes from $5K to $400K with up to 100% profit split.",
};

const PROGRAMS = [
  {
    id: "1-step",
    name: "1-Step",
    badge: "MOST POPULAR",
    badgeColor: "bg-[#D8F26B] text-[var(--ink-950)]",
    description: "Fastest path to funded. Hit 10% in one phase.",
    phases: 1,
    profitTarget: "10%",
    maxDailyLoss: "4%",
    maxOverallLoss: "7%",
    minDays: "5",
    profitSplit: "80% → 90%",
    sizes: [
      { size: "$5K", price: "$59" },
      { size: "$10K", price: "$99" },
      { size: "$25K", price: "$199" },
      { size: "$50K", price: "$309" },
      { size: "$100K", price: "$529" },
      { size: "$200K", price: "$979" },
    ],
    dark: false,
  },
  {
    id: "2-step",
    name: "2-Step",
    badge: null,
    description: "Two phases, lower fees. More room to breathe.",
    phases: 2,
    profitTarget: "8% / 5%",
    maxDailyLoss: "5%",
    maxOverallLoss: "10%",
    minDays: "5",
    profitSplit: "80% → 90%",
    sizes: [
      { size: "$5K", price: "$49" },
      { size: "$10K", price: "$79" },
      { size: "$25K", price: "$159" },
      { size: "$50K", price: "$249" },
      { size: "$100K", price: "$429" },
      { size: "$200K", price: "$799" },
    ],
    dark: false,
  },
  {
    id: "3-step",
    name: "3-Step",
    badge: "LOWEST FEE",
    badgeColor: "bg-[var(--accent-50)] text-[var(--accent-700)]",
    description: "Three phases, lowest entry cost. 5% per phase.",
    phases: 3,
    profitTarget: "5% / 5% / 5%",
    maxDailyLoss: "5%",
    maxOverallLoss: "10%",
    minDays: "3",
    profitSplit: "75% → 90%",
    sizes: [
      { size: "$5K", price: "$39" },
      { size: "$10K", price: "$59" },
      { size: "$25K", price: "$119" },
      { size: "$50K", price: "$189" },
      { size: "$100K", price: "$329" },
      { size: "$200K", price: "$599" },
    ],
    dark: false,
  },
  {
    id: "instant",
    name: "Instant Funded",
    badge: "NO EVALUATION",
    badgeColor: "bg-[var(--accent-50)] text-[var(--accent-700)]",
    description: "Skip the evaluation. Start trading funded immediately.",
    phases: 0,
    profitTarget: "None",
    maxDailyLoss: "3%",
    maxOverallLoss: "6%",
    minDays: "None",
    profitSplit: "70% → 80%",
    sizes: [
      { size: "$5K", price: "$149" },
      { size: "$10K", price: "$249" },
      { size: "$25K", price: "$499" },
      { size: "$50K", price: "$799" },
    ],
    dark: true,
  },
  {
    id: "access",
    name: "Access",
    badge: "PAY AFTER PASS",
    badgeColor: "bg-[var(--accent-50)] text-[var(--accent-700)]",
    description: "No upfront cost. Pay only when you pass.",
    phases: 1,
    profitTarget: "10%",
    maxDailyLoss: "4%",
    maxOverallLoss: "8%",
    minDays: "5",
    profitSplit: "75% → 90%",
    sizes: [
      { size: "$10K", price: "$0 upfront" },
      { size: "$25K", price: "$0 upfront" },
      { size: "$50K", price: "$0 upfront" },
    ],
    dark: false,
  },
];

export default function ChallengesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-16 md:pt-24 pb-12 md:pb-16 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-grid bg-grid-fade opacity-40 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8 text-center">
          <div className="inline-flex items-center gap-2 chip chip-accent mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] pulse-dot" aria-hidden="true" />
            Founders&apos; Cohort · July 1, 2026
          </div>
          <h1 className="font-medium text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] tracking-[-0.03em] text-[var(--ink-950)]">
            Choose your <span className="word-serif">challenge</span>.
          </h1>
          <p className="mt-5 max-w-2xl mx-auto text-[17px] md:text-[18px] leading-[1.55] text-[var(--ink-700)]">
            Five paths to a funded account. Pick the program that fits your trading style and budget.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--ink-950)] px-4 py-2 text-[12.5px] text-white/85">
            <span className="text-[#D8F26B] font-medium">25% off</span> with code{" "}
            <span className="font-mono tracking-wider bg-white/10 px-2 py-0.5 rounded-full">FOUNDERS25</span>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8 space-y-8">
          {PROGRAMS.map((prog) => (
            <div
              key={prog.id}
              id={prog.id}
              className={`rounded-2xl border overflow-hidden ${
                prog.dark
                  ? "bg-[var(--ink-950)] border-[var(--ink-900)] text-white"
                  : "bg-white border-[var(--border)]"
              }`}
            >
              {/* Program header */}
              <div className={`px-6 md:px-8 py-6 border-b ${prog.dark ? "border-white/10" : "border-[var(--border)]"}`}>
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h2 className={`font-medium text-[22px] tracking-tight ${prog.dark ? "text-white" : "text-[var(--ink-950)]"}`}>
                    {prog.name}
                  </h2>
                  {prog.badge && (
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] tracking-eyebrow font-semibold ${prog.badgeColor}`}>
                      {prog.badge}
                    </span>
                  )}
                </div>
                <p className={`text-[14px] ${prog.dark ? "text-white/60" : "text-[var(--ink-500)]"}`}>
                  {prog.description}
                </p>
              </div>

              {/* Specs + sizes */}
              <div className="px-6 md:px-8 py-6 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8">
                {/* Specs */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {[
                    { label: "Profit target", value: prog.profitTarget },
                    { label: "Max daily loss", value: prog.maxDailyLoss },
                    { label: "Max overall loss", value: prog.maxOverallLoss },
                    { label: "Min trading days", value: prog.minDays },
                    { label: "Profit split", value: prog.profitSplit },
                    { label: "Phases", value: prog.phases === 0 ? "None" : prog.phases.toString() },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className={`text-[10.5px] tracking-eyebrow mb-1 ${prog.dark ? "text-white/45" : "text-[var(--ink-400)]"}`}>
                        {label}
                      </p>
                      <p className={`text-[15px] font-medium tabular-nums ${prog.dark ? "text-white" : "text-[var(--ink-950)]"}`}>
                        {value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Sizes */}
                <div className="flex flex-col gap-2 min-w-[200px]">
                  <p className={`text-[10.5px] tracking-eyebrow mb-1 ${prog.dark ? "text-white/45" : "text-[var(--ink-400)]"}`}>
                    Account sizes
                  </p>
                  {prog.sizes.map(({ size, price }) => (
                    <Link
                      key={size}
                      href={`/challenges#${prog.id}-${size.replace("$", "").replace("K", "000")}`}
                      className={`flex items-center justify-between gap-4 px-4 py-2.5 rounded-xl border text-[13px] font-medium transition-all ${
                        prog.dark
                          ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
                          : "border-[var(--border)] bg-[var(--paper)] text-[var(--ink-950)] hover:border-[var(--ink-950)]"
                      }`}
                    >
                      <span>{size}</span>
                      <span className={prog.dark ? "text-[#D8F26B]" : "text-[var(--accent-700)]"}>{price}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className={`px-6 md:px-8 py-5 border-t ${prog.dark ? "border-white/10" : "border-[var(--border)]"}`}>
                <Link
                  href={`/challenges#${prog.id}`}
                  className={`inline-flex items-center gap-2 font-medium text-[14px] h-10 px-5 rounded-full transition-all duration-200 ${
                    prog.dark
                      ? "bg-[#D8F26B] text-[var(--ink-950)] hover:bg-white"
                      : "bg-[var(--accent)] text-white hover:bg-[var(--accent-700)]"
                  }`}
                >
                  Start {prog.name}
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison note */}
      <section className="py-16 bg-[var(--paper-2)] border-t border-[var(--border)]">
        <div className="mx-auto max-w-4xl px-5 md:px-8 text-center">
          <h2 className="font-medium text-[1.8rem] md:text-[2.4rem] tracking-tight text-[var(--ink-950)] mb-4">
            All programs include
          </h2>
          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-left max-w-3xl mx-auto">
            {[
              "100% fee refund on first payout",
              "Bi-weekly payouts, sub-24h",
              "MetaTrader 5 & TradeLocker",
              "News & weekend trading allowed",
              "Expert advisors (EAs) allowed",
              "Auto-scaling every 4 months",
              "No time limit on evaluation",
              "Regulated execution, raw spreads",
              "Crypto, wire & card payments",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-[14px] text-[var(--ink-700)]">
                <Check className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

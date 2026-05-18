import { Calendar, LockKeyhole, Zap, TrendingUp, Earth, Coins } from "lucide-react";

const SPLIT_BARS = [
  { pct: "80%", label: "$5K", height: 28 },
  { pct: "85%", label: "$10K", height: 42 },
  { pct: "90%", label: "$25K+", height: 56 },
];

export function Features() {
  return (
    <section className="relative py-24 md:py-32 bg-[var(--paper-2)] border-y border-[var(--border)]">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Header */}
        <div className="flex items-end justify-between gap-8 flex-wrap mb-14">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-[11px] tracking-eyebrow font-medium mb-5 text-[var(--accent-700)]">
              <span className="h-px w-8 bg-[var(--accent)]/40" />
              Built For Real Traders
            </div>
            <h2 className="font-medium tracking-[-0.025em] text-[2.4rem] md:text-[3.25rem] lg:text-[3.75rem] text-[var(--ink-950)]">
              Trader-first by <span className="word-serif">design</span>.
            </h2>
            <p className="mt-5 text-base md:text-lg leading-relaxed max-w-2xl text-[var(--ink-500)]">
              Every feature is built around one question: would a profitable trader actually use this?
            </p>
          </div>
          <span className="items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium tracking-[0.04em] bg-white text-[var(--ink-700)] border border-[var(--border-strong)] hidden md:inline-flex">
            Updated Q2 2026
          </span>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-12 grid-rows-[auto] gap-4 md:gap-5">
          {/* Profit split — large dark card */}
          <div className="col-span-12 md:col-span-7 row-span-2">
            <div className="h-full rounded-2xl bg-[var(--ink-950)] text-white p-8 md:p-10 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute -top-24 -right-20 w-80 h-80 rounded-full"
                style={{ background: "radial-gradient(closest-side, rgba(14,124,92,0.35), transparent)" }}
              />
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-medium tracking-[0.04em] bg-[#D8F26B] text-[var(--ink-950)] border border-[#BBD75B] mb-5">
                Up to 90% Split
              </span>
              <h3 className="font-medium text-[28px] md:text-[36px] leading-[1.05] tracking-tight max-w-md">
                Keep more of every dollar you earn,{" "}
                <span className="word-serif text-white">always</span>.
              </h3>
              <p className="mt-4 max-w-md text-[14.5px] text-white/65 leading-relaxed">
                Profit splits start at 80% on the $5K starter and scale to 90% on the $25K and $50K
                accounts. Your first payout includes a 100% refund of your evaluation fee.
              </p>
              <div className="mt-8 flex items-end gap-3">
                {SPLIT_BARS.map(({ pct, label, height }) => (
                  <div key={label} className="flex flex-col items-center gap-2">
                    <div
                      className="rounded-md bg-[#D8F26B] text-[var(--ink-950)] flex items-center justify-center font-medium tabular-nums"
                      style={{ width: 64, height, fontSize: 13 }}
                    >
                      {pct}
                    </div>
                    <span className="text-[10.5px] tracking-eyebrow text-white/45">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bi-weekly payouts */}
          <div className="col-span-12 md:col-span-5">
            <div className="h-full rounded-2xl bg-[#E9F5D3] border border-[#CDE39F] p-7 md:p-8 relative overflow-hidden">
              <span className="inline-grid place-items-center rounded-xl w-9 h-9 bg-[var(--ink-950)] text-white">
                <Calendar className="w-4 h-4" aria-hidden="true" strokeWidth={2.2} />
              </span>
              <h3 className="mt-5 font-medium text-[22px] md:text-[24px] tracking-tight text-[var(--ink-950)] leading-snug">
                Bi-weekly payouts.
                <br />
                <span className="word-serif">Sub-24h</span> processing.
              </h3>
              <p className="mt-3 text-[14px] text-[var(--ink-700)] leading-relaxed">
                Every 14 days, automatically. Bank wire, USDT, or e-wallet.
              </p>
            </div>
          </div>

          {/* Regulated execution */}
          <div className="col-span-12 md:col-span-5">
            <div className="h-full surface-card p-7 md:p-8">
              <span className="inline-grid place-items-center rounded-xl w-9 h-9 bg-[var(--accent-50)] text-[var(--accent-700)] border border-[rgba(14,124,92,0.18)]">
                <LockKeyhole className="w-4 h-4" aria-hidden="true" strokeWidth={2.2} />
              </span>
              <h3 className="mt-5 font-medium text-[22px] tracking-tight text-[var(--ink-950)] leading-snug">
                Regulated execution
              </h3>
              <p className="mt-3 text-[14px] text-[var(--ink-500)] leading-relaxed">
                Tier-1 liquidity from regulated brokers. Raw spreads. No slippage gimmicks. No
                re-quotes.
              </p>
            </div>
          </div>

          {/* No time limit */}
          <div className="col-span-6 md:col-span-4">
            <div className="h-full surface-card p-6 md:p-7">
              <span className="inline-grid place-items-center rounded-xl w-9 h-9 bg-[var(--accent-50)] text-[var(--accent-700)] border border-[rgba(14,124,92,0.18)]">
                <Zap className="w-4 h-4" aria-hidden="true" strokeWidth={2.2} />
              </span>
              <h3 className="mt-5 font-medium text-[18px] tracking-tight text-[var(--ink-950)]">
                No time limit
              </h3>
              <p className="mt-2.5 text-[13.5px] text-[var(--ink-500)] leading-relaxed">
                Pass at your pace. Minimum 3 trading days.
              </p>
            </div>
          </div>

          {/* Auto scaling */}
          <div className="col-span-6 md:col-span-4">
            <div className="h-full surface-card p-6 md:p-7">
              <span className="inline-grid place-items-center rounded-xl w-9 h-9 bg-[var(--accent-50)] text-[var(--accent-700)] border border-[rgba(14,124,92,0.18)]">
                <TrendingUp className="w-4 h-4" aria-hidden="true" strokeWidth={2.2} />
              </span>
              <h3 className="mt-5 font-medium text-[18px] tracking-tight text-[var(--ink-950)]">
                Auto scaling
              </h3>
              <p className="mt-2.5 text-[13.5px] text-[var(--ink-500)] leading-relaxed">
                Grow 25% every 4 months. Up to 4× your starting size.
              </p>
            </div>
          </div>

          {/* 142 countries */}
          <div className="col-span-12 md:col-span-4">
            <div className="h-full rounded-2xl bg-[var(--ink-950)] text-white p-6 md:p-7 relative overflow-hidden">
              <span className="inline-grid place-items-center rounded-xl w-9 h-9 bg-[#D8F26B] text-[var(--ink-950)]">
                <Earth className="w-4 h-4" aria-hidden="true" strokeWidth={2.2} />
              </span>
              <h3 className="mt-5 font-medium text-[18px] tracking-tight">142 countries</h3>
              <p className="mt-2.5 text-[13.5px] text-white/60 leading-relaxed">
                Verified traders on six continents.
              </p>
              <p className="mt-4 font-medium text-[28px] tabular-nums tracking-tight">
                <span className="word-serif text-[#D8F26B]">28,400</span>+
              </p>
              <p className="text-[11px] tracking-eyebrow text-white/45">Funded traders</p>
            </div>
          </div>

          {/* 100% refund */}
          <div className="col-span-12 md:col-span-7">
            <div className="h-full rounded-2xl bg-white border border-[var(--border)] p-7 md:p-8 flex items-center gap-6 md:gap-8">
              <div className="shrink-0">
                <span className="inline-grid place-items-center rounded-xl w-12 h-12 bg-[var(--accent-50)] text-[var(--accent-700)] border border-[rgba(14,124,92,0.18)]">
                  <Coins className="w-5 h-5" aria-hidden="true" strokeWidth={2.2} />
                </span>
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-[22px] tracking-tight text-[var(--ink-950)] leading-snug">
                  100% refund on your first payout.
                </h3>
                <p className="mt-2 text-[14px] text-[var(--ink-500)] leading-relaxed max-w-lg">
                  Pass the evaluation and your full challenge fee is returned with your first profit
                  split. Trade our capital for free forever after.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

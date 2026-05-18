import Link from "next/link";
import { Target, KeyRound, Wallet, ArrowRight } from "lucide-react";

const STEPS = [
  {
    icon: Target,
    step: "01",
    title: "Pass the evaluation",
    bullets: [
      "Hit a 10% profit target",
      "Respect 4% daily / 8% max drawdown",
      "Minimum 3 trading days, no time limit",
    ],
    variant: "light" as const,
  },
  {
    icon: KeyRound,
    step: "02",
    title: "Unlock funded account",
    bullets: [
      "Account credentials in under 24 hours",
      "Up to $200,000 in scaled capital",
      "Same rules — no daily target pressure",
    ],
    variant: "dark" as const,
  },
  {
    icon: Wallet,
    step: "03",
    title: "Trade & get paid",
    bullets: [
      "First payout 14 days after first trade",
      "Up to 90% profit split, wired bi-weekly",
      "100% refund of your fee on payout #1",
    ],
    variant: "green" as const,
  },
];

export function EvaluationSteps() {
  return (
    <section id="how" className="relative py-24 md:py-32 bg-[var(--paper-2)] border-y border-[var(--border)]">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-end justify-between gap-8 flex-wrap mb-14">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-[11px] tracking-eyebrow font-medium mb-5 text-[var(--accent-700)]">
              <span className="h-px w-8 bg-[var(--accent)]/40" />
              How It Works
            </div>
            <h2 className="font-medium tracking-[-0.025em] text-[2.4rem] md:text-[3.25rem] lg:text-[3.75rem] text-[var(--ink-950)]">
              Three steps from
              <br />
              signup to <span className="word-serif">funded</span>.
            </h2>
            <p className="mt-5 text-base md:text-lg leading-relaxed max-w-2xl text-[var(--ink-500)]">
              No second phases. No 60-day clocks. No hidden gotchas. Just trade — and get paid.
            </p>
          </div>
          <Link
            href="/rules"
            className="items-center justify-center gap-2 font-medium h-11 px-5 text-[14px] rounded-full bg-white text-[var(--ink-950)] border border-[var(--border-strong)] hover:border-[var(--ink-950)] hover:bg-[var(--paper-2)] hidden md:inline-flex transition-all duration-200"
          >
            Read the full rules
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="relative">
          {/* Connector line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-12 left-[16.66%] right-[16.66%] h-px"
            style={{
              background:
                "repeating-linear-gradient(90deg, rgba(11,15,26,0.18) 0 6px, transparent 6px 12px)",
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 relative">
            {STEPS.map(({ icon: Icon, step, title, bullets, variant }) => {
              const isLight = variant === "light";
              const isDark = variant === "dark";
              const isGreen = variant === "green";

              return (
                <div
                  key={step}
                  className={`relative rounded-2xl p-7 md:p-8 h-full overflow-hidden ${
                    isDark
                      ? "bg-[var(--ink-950)] text-white border border-[var(--ink-900)]"
                      : isGreen
                      ? "bg-[#E9F5D3] border border-[#CDE39F] text-[var(--ink-950)]"
                      : "bg-white border border-[var(--border)] text-[var(--ink-950)] shadow-[0_1px_2px_rgba(11,15,26,0.04),0_18px_36px_-22px_rgba(11,15,26,0.12)]"
                  }`}
                >
                  <div className="flex items-start justify-between mb-7">
                    <span
                      className={`grid place-items-center w-11 h-11 rounded-xl ${
                        isDark
                          ? "bg-white/10 text-[#D8F26B]"
                          : isGreen
                          ? "bg-[var(--ink-950)] text-[#D8F26B]"
                          : "bg-[var(--accent-50)] text-[var(--accent-700)]"
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" strokeWidth={2.2} />
                    </span>
                    <span
                      className={`text-[11px] tracking-eyebrow ${
                        isDark ? "text-white/45" : "text-[var(--ink-400)]"
                      }`}
                    >
                      Step {step}
                    </span>
                  </div>

                  <h3
                    className={`font-medium text-[24px] md:text-[26px] leading-snug tracking-tight ${
                      isDark ? "text-white" : "text-[var(--ink-950)]"
                    }`}
                  >
                    {title}
                  </h3>

                  <ul className={`mt-6 space-y-3 text-[14px] ${isDark ? "text-white/70" : "text-[var(--ink-500)]"}`}>
                    {bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <span
                          className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                            isDark
                              ? "bg-[#D8F26B]"
                              : isGreen
                              ? "bg-[var(--ink-950)]"
                              : "bg-[var(--accent)]"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { Gift, ArrowUpRight, Users, TrendingUp } from "lucide-react";

export function ReferralPromo() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.85fr] gap-6 lg:gap-8 items-stretch">
          {/* Left: dark promo */}
          <div className="rounded-2xl bg-[var(--ink-950)] text-white p-8 md:p-12 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -right-16 w-80 h-80 rounded-full"
              style={{ background: "radial-gradient(closest-side, rgba(216,242,107,0.18), transparent)" }}
            />
            <div className="flex items-center gap-2 chip !bg-white/10 !border-white/15 !text-white/85 mb-6">
              <Gift className="w-3.5 h-3.5 text-[#D8F26B]" aria-hidden="true" strokeWidth={2.2} />
              Founders&apos; Referral
            </div>
            <h2 className="font-medium text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02] tracking-[-0.025em] max-w-2xl">
              Refer traders.{" "}
              <span className="word-serif">Earn forever</span>.
            </h2>
            <p className="mt-5 max-w-lg text-[15px] text-white/65 leading-relaxed">
              Earn a 15% lifetime commission on every challenge bought through your link. Top 10
              referrers at launch get a guaranteed $25,000 funded account — no evaluation required.
            </p>
            <div className="mt-9 grid grid-cols-3 gap-4 max-w-md">
              {[
                { value: "15%", label: "Lifetime" },
                { value: "$25K", label: "Top 10 bonus" },
                { value: "24h", label: "Payouts" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="font-medium text-[24px] tabular-nums tracking-tight text-white">{value}</p>
                  <p className="text-[11px] tracking-eyebrow text-white/45 mt-1">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/referral"
                className="inline-flex items-center justify-center gap-2 font-medium h-[52px] px-7 text-[15px] rounded-full bg-[#D8F26B] text-[var(--ink-950)] hover:bg-white active:scale-[0.985] transition-all duration-200"
              >
                Open Referral Dashboard
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right: stats card */}
          <div className="surface-elevated p-7 md:p-8 flex flex-col">
            <p className="text-[11px] tracking-eyebrow text-[var(--ink-400)] mb-2">Sample Referral Stats</p>
            <h3 className="font-medium text-[22px] tracking-tight text-[var(--ink-950)] mb-6">
              What top referrers earn
            </h3>
            <ul className="flex-1 divide-y divide-[var(--border)]">
              {[
                { icon: Users, label: "Referred traders", sub: "this month", value: "47", accent: false },
                { icon: TrendingUp, label: "Conversion rate", sub: "vs 18% average", value: "31.8%", accent: false },
                { icon: Gift, label: "Commissions earned", sub: "lifetime · paid", value: "$2,184", accent: true },
              ].map(({ icon: Icon, label, sub, value, accent }) => (
                <li key={label} className="py-4 flex items-center gap-4">
                  <span className="grid place-items-center w-10 h-10 rounded-xl bg-[var(--paper-2)] text-[var(--ink-700)]">
                    <Icon className="w-4 h-4" aria-hidden="true" strokeWidth={2.2} />
                  </span>
                  <div className="flex-1">
                    <p className="text-[13px] text-[var(--ink-500)]">{label}</p>
                    <p className="text-[11px] tracking-eyebrow text-[var(--ink-400)]">{sub}</p>
                  </div>
                  <p className={`font-medium text-[18px] tabular-nums ${accent ? "text-[var(--accent-700)]" : "text-[var(--ink-950)]"}`}>
                    {value}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-5 pt-5 border-t border-[var(--border)] flex items-center gap-3 text-[12px] text-[var(--ink-500)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] pulse-dot" />
              Live ranking · Updated every 6 hours
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

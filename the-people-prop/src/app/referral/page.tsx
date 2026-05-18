import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Gift, Users, TrendingUp, Copy, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Referral Program",
  description:
    "Earn 15% lifetime commission on every challenge purchased through your referral link. Top 10 referrers get a $25,000 funded account.",
};

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Get your link",
    desc: "Sign up or log in to receive your unique referral link. Share it anywhere — social media, Discord, YouTube, or email.",
  },
  {
    step: "02",
    title: "Traders buy challenges",
    desc: "When someone clicks your link and purchases any challenge, you earn 15% of the sale price — instantly tracked.",
  },
  {
    step: "03",
    title: "Earn forever",
    desc: "Your commission is lifetime. Every time that trader buys a new challenge or upgrades, you earn again. No expiry.",
  },
];

const TIERS = [
  { name: "Starter", referrals: "1–9", commission: "15%", bonus: "—" },
  { name: "Pro", referrals: "10–49", commission: "15%", bonus: "Priority support" },
  { name: "Elite", referrals: "50–99", commission: "15%", bonus: "$5K funded account" },
  { name: "Founders Top 10", referrals: "Top 10 at launch", commission: "15%", bonus: "$25K funded account", highlight: true },
];

export default function ReferralPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-16 md:pt-24 pb-16 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-grid bg-grid-fade opacity-40 pointer-events-none" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[400px] pointer-events-none"
          style={{ background: "radial-gradient(800px 300px at 50% 0%, rgba(14,124,92,0.10), transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8 text-center">
          <div className="inline-flex items-center gap-2 chip chip-accent mb-6">
            <Gift className="w-3 h-3 text-[var(--accent)]" aria-hidden="true" strokeWidth={2.2} />
            Founders&apos; Referral Program
          </div>
          <h1 className="font-medium text-[clamp(2.4rem,7vw,5.25rem)] leading-[0.98] tracking-[-0.035em] text-[var(--ink-950)]">
            Refer traders.
            <br />
            <span className="word-serif">Earn forever</span>.
          </h1>
          <p className="mt-7 max-w-xl mx-auto text-[17px] md:text-[18px] leading-[1.55] text-[var(--ink-700)]">
            Earn 15% lifetime commission on every challenge purchased through your link. Top 10
            referrers at launch get a $25,000 funded account — no evaluation required.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 font-medium h-[52px] px-7 text-[15px] rounded-full bg-[var(--accent)] text-white hover:bg-[var(--accent-700)] shadow-[0_8px_24px_-10px_rgba(14,124,92,0.55)] active:scale-[0.985] transition-all duration-200"
            >
              Get My Referral Link
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-3 gap-6 max-w-lg mx-auto">
            {[
              { value: "15%", label: "Lifetime commission" },
              { value: "$25K", label: "Top 10 bonus" },
              { value: "24h", label: "Payout processing" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-medium text-[32px] md:text-[40px] tabular-nums tracking-tight text-[var(--ink-950)]">
                  {value}
                </p>
                <p className="mt-1 text-[12px] tracking-eyebrow text-[var(--ink-500)]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-[var(--paper-2)] border-y border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="font-medium text-[2rem] md:text-[2.5rem] tracking-tight text-[var(--ink-950)] mb-10 text-center">
            How it <span className="word-serif">works</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map(({ step, title, desc }) => (
              <div key={step} className="surface-card rounded-2xl p-7">
                <span className="text-[11px] tracking-eyebrow text-[var(--ink-400)]">Step {step}</span>
                <h3 className="mt-3 font-medium text-[20px] tracking-tight text-[var(--ink-950)]">{title}</h3>
                <p className="mt-3 text-[14px] text-[var(--ink-500)] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <h2 className="font-medium text-[2rem] md:text-[2.5rem] tracking-tight text-[var(--ink-950)] mb-10 text-center">
            Referral <span className="word-serif">tiers</span>
          </h2>
          <div className="surface-elevated overflow-hidden rounded-2xl">
            <div className="grid grid-cols-4 bg-[var(--paper-2)] border-b border-[var(--border)] text-[11px] tracking-eyebrow text-[var(--ink-500)]">
              {["Tier", "Referrals", "Commission", "Bonus"].map((h) => (
                <div key={h} className="px-5 md:px-7 py-4">{h}</div>
              ))}
            </div>
            {TIERS.map(({ name, referrals, commission, bonus, highlight }) => (
              <div
                key={name}
                className={`grid grid-cols-4 border-b border-[var(--border)] last:border-b-0 ${
                  highlight ? "bg-[var(--ink-950)] text-white" : "hover:bg-[var(--paper-2)]/50"
                } transition-colors`}
              >
                <div className={`px-5 md:px-7 py-4 text-[14px] font-medium ${highlight ? "text-white" : "text-[var(--ink-950)]"}`}>
                  {name}
                </div>
                <div className={`px-5 md:px-7 py-4 text-[14px] ${highlight ? "text-white/70" : "text-[var(--ink-600)]"}`}>
                  {referrals}
                </div>
                <div className={`px-5 md:px-7 py-4 text-[14px] font-medium ${highlight ? "text-[#D8F26B]" : "text-[var(--accent-700)]"}`}>
                  {commission}
                </div>
                <div className={`px-5 md:px-7 py-4 text-[14px] ${highlight ? "text-white font-medium" : "text-[var(--ink-600)]"}`}>
                  {bonus}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[var(--ink-950)] text-white">
        <div className="mx-auto max-w-3xl px-5 md:px-8 text-center">
          <h2 className="font-medium text-[2rem] md:text-[2.8rem] tracking-tight mb-5">
            Start earning <span className="word-serif">today</span>.
          </h2>
          <p className="text-[15px] text-white/65 mb-8 leading-relaxed">
            Sign up or log in to get your unique referral link. Share it and start earning 15%
            lifetime commission on every challenge sold.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 font-medium h-[52px] px-7 text-[15px] rounded-full bg-[#D8F26B] text-[var(--ink-950)] hover:bg-white transition-all duration-200"
          >
            Get My Referral Link
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Check, X, ArrowUpRight } from "lucide-react";
import { Accordion } from "@/components/Accordion";

export const metadata: Metadata = {
  title: "Rules",
  description:
    "Every TPP rule, written plainly. Profit targets, drawdown limits, consistency policy, news trading, scaling plan, and refund policy.",
};

const RULE_SECTIONS = [
  {
    title: "Profit Targets",
    rules: [
      { label: "1-Step", value: "10% of account balance" },
      { label: "2-Step Phase 1", value: "8% of account balance" },
      { label: "2-Step Phase 2", value: "5% of account balance" },
      { label: "3-Step (each phase)", value: "5% of account balance" },
    ],
  },
  {
    title: "Drawdown Limits",
    rules: [
      { label: "Max daily loss (1-Step)", value: "4% of balance at start of day" },
      { label: "Max overall loss (1-Step)", value: "7% of initial balance" },
      { label: "Max daily loss (2/3-Step)", value: "5% of balance at start of day" },
      { label: "Max overall loss (2/3-Step)", value: "10% of initial balance" },
    ],
  },
  {
    title: "Trading Requirements",
    rules: [
      { label: "Minimum trading days", value: "3 days (1-Step), 5 days (2/3-Step)" },
      { label: "Time limit", value: "None — trade at your own pace" },
      { label: "Consistency rule", value: "No single day > 30% of total profit" },
      { label: "News trading", value: "Allowed — no restrictions" },
      { label: "Weekend holding", value: "Allowed" },
      { label: "Expert advisors (EAs)", value: "Allowed" },
      { label: "Copy trading", value: "Allowed (own accounts only)" },
    ],
  },
  {
    title: "Funded Account Rules",
    rules: [
      { label: "Profit split", value: "80% → 90% (scales with account size)" },
      { label: "Payout cycle", value: "Bi-weekly, every 14 days" },
      { label: "Payout processing", value: "Under 24 hours" },
      { label: "First payout", value: "14 days after first funded trade" },
      { label: "Fee refund", value: "100% refunded with first payout" },
      { label: "Scaling", value: "+25% every 4 months of consistent profit" },
      { label: "Max funded size", value: "$200,000 (up to $800K with scaling)" },
    ],
  },
];

const ALLOWED = [
  "News trading",
  "Weekend holding",
  "Expert advisors (EAs)",
  "Copy trading (own accounts)",
  "Hedging",
  "Scalping",
  "Algorithmic trading",
];

const NOT_ALLOWED = [
  "Account sharing or selling",
  "Toxic flow / latency arbitrage",
  "Reverse arbitrage",
  "Tick scalping",
  "Exploiting platform bugs",
  "Coordinated group trading",
];

const FULL_FAQS = [
  { q: "What is The People Prop?", a: "TPP is a proprietary trading firm that funds skilled retail traders with up to $200,000 in evaluation capital. Pass the evaluation, trade our capital, and keep up to 90% of the profits." },
  { q: "When does TPP launch?", a: "We launch publicly on July 1, 2026. Join the waitlist for early access, founders' pricing, and priority evaluation slots." },
  { q: "Do I need experience to apply?", a: "There is no formal experience requirement, but our evaluation is built for traders who have a demonstrated edge. We strongly recommend 6+ months of consistent demo or live trading before purchasing." },
  { q: "What platforms do you support?", a: "TPP runs on MetaTrader 5 and cTrader at launch, with TradingView integration in Q4 2026. All execution is on raw spreads with $3 round-turn commission per standard lot." },
  { q: "How long does the evaluation take?", a: "There is no time limit. Most traders pass the 1-step evaluation in 8 to 25 trading days. Minimum is 3 trading days." },
  { q: "What is the profit split on a funded account?", a: "Profit splits range from 80% on the $5K starter to 90% on the $25K and $50K accounts. The first payout includes a 100% refund of your evaluation fee." },
  { q: "Can I trade news events?", a: "Yes. News trading is fully allowed on all TPP accounts, both during evaluation and on funded accounts. There are no restrictions around high-impact news events." },
  { q: "What is the consistency rule?", a: "No single trading day can account for more than 30% of your total profit during the evaluation. This ensures you demonstrate consistent, repeatable performance rather than one lucky day." },
  { q: "How does the scaling plan work?", a: "After every 4 months of consistent profitability on a funded account, your account size increases by 25%. Starting from $25K, you can scale up to $100K in 12 months." },
  { q: "What payment methods do you accept?", a: "We accept Visa, Mastercard, American Express, USDT, Bitcoin, Ethereum, Wise transfers, and bank wire. All payments are processed securely." },
  { q: "What is the refund policy?", a: "If you do not receive your funded account credentials within 24 hours of passing, you are entitled to a full refund. Additionally, your evaluation fee is 100% refunded with your first profit payout." },
  { q: "Can I have multiple accounts?", a: "Yes. You may hold up to 3 evaluation accounts simultaneously, and up to 5 funded accounts. Each account must be traded independently." },
];

export default function RulesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-16 md:pt-24 pb-12 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-grid bg-grid-fade opacity-40 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex items-center gap-3 text-[11px] tracking-eyebrow font-medium mb-5 text-[var(--accent-700)]">
            <span className="h-px w-8 bg-[var(--accent)]/40" />
            The Rulebook
          </div>
          <h1 className="font-medium text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] tracking-[-0.03em] text-[var(--ink-950)] max-w-3xl">
            Every rule, written <span className="word-serif">plainly</span>.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] md:text-[18px] leading-[1.55] text-[var(--ink-700)]">
            No fine print. No gotchas. These are the complete rules for evaluation and funded accounts.
          </p>
        </div>
      </section>

      {/* Rule sections */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8 space-y-8">
          {RULE_SECTIONS.map((section) => (
            <div key={section.title} className="surface-card rounded-2xl overflow-hidden">
              <div className="px-6 md:px-8 py-5 border-b border-[var(--border)] bg-[var(--paper-2)]">
                <h2 className="font-medium text-[18px] text-[var(--ink-950)]">{section.title}</h2>
              </div>
              <div className="divide-y divide-[var(--border)]">
                {section.rules.map(({ label, value }) => (
                  <div key={label} className="px-6 md:px-8 py-4 flex items-baseline gap-4 flex-wrap">
                    <span className="text-[14px] text-[var(--ink-600)] min-w-[200px]">{label}</span>
                    <span className="text-[14px] font-medium text-[var(--ink-950)]">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Allowed / Not allowed */}
      <section className="py-16 bg-[var(--paper-2)] border-y border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="font-medium text-[2rem] md:text-[2.5rem] tracking-tight text-[var(--ink-950)] mb-10">
            What&apos;s <span className="word-serif">allowed</span>?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="surface-card rounded-2xl p-6 md:p-8">
              <h3 className="font-medium text-[16px] text-[var(--ink-950)] mb-5 flex items-center gap-2">
                <Check className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" strokeWidth={2.5} />
                Allowed
              </h3>
              <ul className="space-y-3">
                {ALLOWED.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[14px] text-[var(--ink-700)]">
                    <Check className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="surface-card rounded-2xl p-6 md:p-8">
              <h3 className="font-medium text-[16px] text-[var(--ink-950)] mb-5 flex items-center gap-2">
                <X className="w-4 h-4 text-red-400" aria-hidden="true" strokeWidth={2.5} />
                Not Allowed
              </h3>
              <ul className="space-y-3">
                {NOT_ALLOWED.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[14px] text-[var(--ink-700)]">
                    <X className="w-3.5 h-3.5 text-[var(--ink-300)] shrink-0" aria-hidden="true" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Full FAQ */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="flex items-center gap-3 text-[11px] tracking-eyebrow font-medium mb-5 text-[var(--accent-700)] justify-center">
              <span className="h-px w-8 bg-[var(--accent)]/40" />
              Full FAQ
            </div>
            <h2 className="font-medium tracking-[-0.025em] text-[2.4rem] md:text-[3.25rem] text-[var(--ink-950)]">
              All 12 questions, <span className="word-serif">answered</span>.
            </h2>
          </div>
          <Accordion items={FULL_FAQS} />
          <div className="mt-10 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-medium h-11 px-5 text-[14px] rounded-full bg-[var(--accent)] text-white hover:bg-[var(--accent-700)] transition-all duration-200"
            >
              Still have questions? Contact us
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

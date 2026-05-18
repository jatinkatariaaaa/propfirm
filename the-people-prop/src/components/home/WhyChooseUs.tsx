import { Check, X } from "lucide-react";

const ROWS = [
  { feature: "Profit split", tpp: "Up to 90%", industry: "70 – 80% typical" },
  { feature: "Evaluation phases", tpp: "1 step — pass once", industry: "2 to 3 phases" },
  { feature: "Payout cycle", tpp: "Bi-weekly, sub-24h", industry: "Monthly, 3 – 7 days" },
  { feature: "Refund on first payout", tpp: "100%", industry: "0 – 30%" },
  { feature: "News & weekend trading", tpp: "Allowed, no penalty", industry: "Restricted or banned" },
  { feature: "Time limit", tpp: "None", industry: "30 – 60 days" },
  { feature: "Scaling plan", tpp: "Auto every 4 months", industry: "Manual review" },
];

export function WhyChooseUs() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <div className="flex items-center gap-3 text-[11px] tracking-eyebrow font-medium mb-5 text-[var(--accent-700)] justify-center">
            <span className="h-px w-8 bg-[var(--accent)]/40" />
            Side By Side
          </div>
          <h2 className="font-medium tracking-[-0.025em] text-[2.4rem] md:text-[3.25rem] lg:text-[3.75rem] text-[var(--ink-950)]">
            We did the math.
            <br />
            <span className="word-serif">Other firms</span> didn&apos;t.
          </h2>
          <p className="mt-5 text-base md:text-lg leading-relaxed max-w-2xl text-[var(--ink-500)] mx-auto">
            Compare what TPP offers against industry-standard prop firms.
          </p>
        </div>

        <div className="surface-elevated overflow-hidden max-w-4xl mx-auto">
          {/* Table header */}
          <div className="grid grid-cols-[1.2fr_1fr_1fr] bg-[var(--paper-2)] border-b border-[var(--border)]">
            <div className="px-5 md:px-7 py-4 text-[11px] tracking-eyebrow text-[var(--ink-500)]">Feature</div>
            <div className="px-5 md:px-7 py-4 text-[12px] font-medium text-[var(--ink-950)] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              The People Prop
            </div>
            <div className="px-5 md:px-7 py-4 text-[12px] text-[var(--ink-500)]">Industry average</div>
          </div>

          {/* Rows */}
          <div>
            {ROWS.map(({ feature, tpp, industry }) => (
              <div
                key={feature}
                className="grid grid-cols-[1.2fr_1fr_1fr] border-b border-[var(--border)] last:border-b-0 hover:bg-[var(--paper-2)]/50 transition-colors"
              >
                <div className="px-5 md:px-7 py-4 text-[14px] text-[var(--ink-700)]">{feature}</div>
                <div className="px-5 md:px-7 py-4 text-[14px] font-medium text-[var(--ink-950)] flex items-center gap-2">
                  <Check className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" strokeWidth={2.5} />
                  {tpp}
                </div>
                <div className="px-5 md:px-7 py-4 text-[14px] text-[var(--ink-500)] flex items-center gap-2">
                  <X className="w-4 h-4 text-[var(--ink-300)] shrink-0" aria-hidden="true" strokeWidth={2} />
                  {industry}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

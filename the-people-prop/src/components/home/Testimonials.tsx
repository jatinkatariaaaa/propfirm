import { Quote, CircleCheck } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "I've evaluated with four prop firms before TPP. The execution feels like a real institutional desk — no slippage tricks, no shifting goalposts. Got my first payout in 11 days.",
    name: "Marcus Adeyemi",
    handle: "@marcus.fx",
    location: "Lagos, NG",
    initials: "MA",
    payout: "$18,420",
    offset: false,
  },
  {
    quote:
      "The consistency rule is actually fair here. It's about being a real trader, not gaming the system. The 90% split on the 25K is the highest I've seen anywhere.",
    name: "Sofía Carrasco",
    handle: "@sofi.trades",
    location: "Madrid, ES",
    initials: "SC",
    payout: "$9,610",
    offset: true,
  },
  {
    quote:
      "Scaling plan got me from a 25K to a 75K in 8 months. Bi-weekly payouts always land on time. The whole experience just feels premium — a different tier from anything else I've used.",
    name: "Daniel Park",
    handle: "@dpfx",
    location: "Seoul, KR",
    initials: "DP",
    payout: "$24,300",
    offset: false,
  },
];

export function Testimonials() {
  return (
    <section className="relative py-24 md:py-32 bg-[var(--paper-2)] border-y border-[var(--border)]">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="flex items-center gap-3 text-[11px] tracking-eyebrow font-medium mb-5 text-[var(--accent-700)] justify-center">
            <span className="h-px w-8 bg-[var(--accent)]/40" />
            Trader Voices
          </div>
          <h2 className="font-medium tracking-[-0.025em] text-[2.4rem] md:text-[3.25rem] lg:text-[3.75rem] text-[var(--ink-950)]">
            Real <span className="word-serif">payouts</span>.
            <br />
            Real reviews.
          </h2>
          <p className="mt-5 text-base md:text-lg leading-relaxed max-w-2xl text-[var(--ink-500)] mx-auto">
            Every testimonial below is from a verified TPP trader, with a verified payout receipt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {TESTIMONIALS.map(({ quote, name, handle, location, initials, payout, offset }) => (
            <div key={name} className={offset ? "md:translate-y-6" : ""}>
              <article className="surface-elevated h-full p-7 md:p-8 flex flex-col">
                <Quote
                  className="w-7 h-7 text-[var(--accent)]/35 mb-5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <p className="text-[15px] md:text-[15.5px] leading-relaxed text-[var(--ink-700)] flex-1">
                  &ldquo;{quote}&rdquo;
                </p>
                <div className="mt-7 pt-6 border-t border-[var(--border)] flex items-center gap-3">
                  <div className="grid place-items-center w-11 h-11 rounded-full bg-[var(--ink-950)] text-white text-[13px] font-medium tracking-wide">
                    {initials}
                  </div>
                  <div className="flex-1 leading-tight">
                    <p className="text-[14px] font-medium text-[var(--ink-950)]">{name}</p>
                    <p className="text-[12px] text-[var(--ink-400)]">
                      {handle} · {location}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium tracking-[0.04em] bg-[#E9F5F0] text-[var(--accent-700)] border border-[rgba(14,124,92,0.22)]">
                    <CircleCheck className="w-3 h-3" aria-hidden="true" strokeWidth={2.5} />
                    {payout}
                  </span>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowUpRight, Shield, Zap } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-50 pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[420px] pointer-events-none"
        style={{ background: "radial-gradient(800px 360px at 50% 100%, rgba(14,124,92,0.10), transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-5xl px-5 md:px-8 text-center">
        <p className="text-[11px] tracking-eyebrow text-[var(--accent-700)] mb-5">
          Founders&apos; Cohort · 1,000 seats
        </p>
        <h2 className="font-medium text-[clamp(2.4rem,7vw,5.25rem)] leading-[0.98] tracking-[-0.035em] text-[var(--ink-950)]">
          Your capital is waiting.
          <br />
          Come take <span className="word-serif">it</span>.
        </h2>
        <p className="mt-7 max-w-xl mx-auto text-[16px] text-[var(--ink-500)] leading-relaxed">
          One fair evaluation. Up to $200,000 funded. 90% profit split. Paid bi-weekly. No second
          phases. No hidden tricks.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/challenges"
            className="inline-flex items-center justify-center gap-2 font-medium h-[52px] px-7 text-[15px] rounded-full bg-[var(--accent)] text-white hover:bg-[var(--accent-700)] shadow-[0_8px_24px_-10px_rgba(14,124,92,0.55)] hover:shadow-[0_12px_30px_-10px_rgba(14,124,92,0.7)] active:scale-[0.985] transition-all duration-200"
          >
            Start My Challenge
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/rules"
            className="inline-flex items-center justify-center gap-2 font-medium h-[52px] px-7 text-[15px] rounded-full bg-white text-[var(--ink-950)] border border-[var(--border-strong)] hover:border-[var(--ink-950)] hover:bg-[var(--paper-2)] transition-all duration-200"
          >
            Read the full rulebook
          </Link>
        </div>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[13px] text-[var(--ink-500)]">
          <li className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" strokeWidth={2.2} />
            Regulated execution
          </li>
          <li className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" strokeWidth={2.2} />
            Sub-24h payouts
          </li>
          <li>14-day refund guarantee</li>
        </ul>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { CountdownBanner } from "@/components/home/CountdownBanner";
import { ChallengeCalculator } from "@/components/home/ChallengeCalculator";
import { Features } from "@/components/home/Features";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { EvaluationSteps } from "@/components/home/EvaluationSteps";
import { PayoutSection } from "@/components/home/PayoutSection";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { ReferralPromo } from "@/components/home/ReferralPromo";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Accordion } from "@/components/Accordion";

const HOME_FAQS = [
  {
    q: "What is The People Prop?",
    a: "TPP is a proprietary trading firm that funds skilled retail traders with up to $200,000 in evaluation capital. Pass the evaluation, trade our capital, and keep up to 90% of the profits.",
    category: "general",
  },
  {
    q: "When does TPP launch?",
    a: "We launch publicly on July 1, 2026. Join the waitlist for early access, founders' pricing, and priority evaluation slots.",
    category: "general",
  },
  {
    q: "Do I need experience to apply?",
    a: "There is no formal experience requirement, but our evaluation is built for traders who have a demonstrated edge. We strongly recommend 6+ months of consistent demo or live trading before purchasing.",
    category: "general",
  },
  {
    q: "What platforms do you support?",
    a: "TPP runs on MetaTrader 5 and cTrader at launch, with TradingView integration in Q4 2026. All execution is on raw spreads with $3 round-turn commission per standard lot.",
    category: "platform",
  },
  {
    q: "How long does the evaluation take?",
    a: "There is no time limit. Most traders pass the 1-step evaluation in 8 to 25 trading days. Minimum is 3 trading days.",
    category: "rules",
  },
  {
    q: "What is the profit split on a funded account?",
    a: "Profit splits range from 80% on the $5K starter to 90% on the $25K and $50K accounts. The first payout includes a 100% refund of your evaluation fee.",
    category: "payouts",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <CountdownBanner />
      <ChallengeCalculator />
      <Features />
      <WhyChooseUs />
      <EvaluationSteps />
      <PayoutSection />
      <Stats />
      <Testimonials />
      <ReferralPromo />

      {/* FAQ Section */}
      <section className="relative py-24 md:py-32 bg-[var(--paper-2)] border-y border-[var(--border)]">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="flex items-center gap-3 text-[11px] tracking-eyebrow font-medium mb-5 text-[var(--accent-700)] justify-center">
              <span className="h-px w-8 bg-[var(--accent)]/40" />
              Frequently Asked
            </div>
            <h2 className="font-medium tracking-[-0.025em] text-[2.4rem] md:text-[3.25rem] lg:text-[3.75rem] text-[var(--ink-950)]">
              The questions <span className="word-serif">traders</span> ask first.
            </h2>
            <p className="mt-5 text-base md:text-lg leading-relaxed max-w-2xl text-[var(--ink-500)] mx-auto">
              Everything you need to know before buying. For the full list, see the FAQ page.
            </p>
          </div>
          <Accordion items={HOME_FAQS} />
          <div className="mt-8 text-center">
            <Link
              href="/rules"
              className="inline-flex items-center justify-center gap-2 font-medium h-11 px-5 text-[14px] rounded-full text-[var(--ink-700)] hover:text-[var(--ink-950)] hover:bg-[var(--ink-50)] transition-all duration-200"
            >
              See all 12 questions
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

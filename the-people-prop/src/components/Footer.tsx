import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { IconMark } from "./IconMark";

const PRODUCT_LINKS = [
  { href: "/challenges", label: "Challenges" },
  { href: "/rules", label: "Rules" },
  { href: "/referral", label: "Referral program" },
  { href: "/login", label: "Sign in" },
];

const COMPANY_LINKS = [
  { href: "/contact", label: "About TPP" },
  { href: "/contact", label: "Careers" },
  { href: "/contact", label: "Press" },
  { href: "/referral", label: "Affiliate" },
];

const RESOURCE_LINKS = [
  { href: "/contact", label: "Help center" },
  { href: "/rules", label: "Trading hours" },
  { href: "/contact", label: "Status" },
  { href: "/contact", label: "Contact" },
];

const LEGAL_LINKS = [
  { href: "/contact", label: "Terms" },
  { href: "/contact", label: "Privacy" },
  { href: "/contact", label: "Risk disclosure" },
  { href: "/contact", label: "AML policy" },
];

const PAYMENT_METHODS = ["Visa", "Mastercard", "AmEx", "USDT", "BTC", "ETH", "Wise", "Bank Wire"];

export function Footer() {
  return (
    <footer className="relative">
      {/* Newsletter + Discord */}
      <div className="mx-auto max-w-7xl px-5 md:px-8 pb-12 md:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Newsletter */}
          <div className="rounded-2xl bg-[var(--ink-950)] text-white p-7 md:p-9 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-20 w-72 h-72 rounded-full"
              style={{ background: "radial-gradient(closest-side, rgba(216,242,107,0.18), transparent)" }}
            />
            <p className="text-[11px] tracking-eyebrow text-[#D8F26B] mb-3">Monthly Giveaway</p>
            <h3 className="font-medium text-[26px] md:text-[30px] leading-[1.1] tracking-tight max-w-md">
              Win a $25,000 funded account.{" "}
              <span className="word-serif text-white/85">Every month.</span>
            </h3>
            <form className="mt-6 flex flex-col sm:flex-row gap-2 max-w-md" action="#">
              <input
                type="email"
                required
                placeholder="you@trading.com"
                className="flex-1 h-11 rounded-full bg-white/10 border border-white/15 px-4 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#D8F26B]"
              />
              <button
                type="submit"
                className="h-11 px-5 rounded-full bg-[#D8F26B] text-[var(--ink-950)] text-[14px] font-medium hover:bg-white transition-colors"
              >
                Enter draw
              </button>
            </form>
            <p className="mt-3 text-[11.5px] text-white/45">
              One entry per email · drawn the 1st of every month
            </p>
          </div>

          {/* Discord */}
          <div className="rounded-2xl bg-[#E9F5D3] border border-[#CDE39F] p-7 md:p-9 relative overflow-hidden">
            <p className="text-[11px] tracking-eyebrow text-[var(--ink-700)] mb-3">Live Community</p>
            <h3 className="font-medium text-[26px] md:text-[30px] leading-[1.1] tracking-tight text-[var(--ink-950)] max-w-md">
              Join 14,000+ funded traders on{" "}
              <span className="word-serif">Discord.</span>
            </h3>
            <p className="mt-3 text-[14px] text-[var(--ink-700)] max-w-md leading-relaxed">
              Daily trade reviews, live payout drops, weekly setups from top-tier traders. Voice
              channels open 24/5.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[var(--ink-950)] text-white text-[14px] font-medium hover:bg-[var(--ink-900)] transition-colors"
            >
              Join Discord
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-[var(--ink-950)] text-white">
        <div className="mx-auto max-w-7xl px-5 md:px-8 pt-16 md:pt-20 pb-10">
          {/* Tagline */}
          <div className="border-b border-white/10 pb-12 md:pb-16">
            <p className="text-[11px] tracking-eyebrow text-white/45 mb-5">
              The People Prop · Est. 2026
            </p>
            <h2 className="font-medium text-[clamp(2rem,5.5vw,4.5rem)] leading-[0.98] tracking-[-0.03em] max-w-4xl">
              Make money trading
              <br />
              our <span className="word-serif text-white">capital</span>.
            </h2>
          </div>

          {/* Links grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-10 py-12 md:py-14">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <Link href="/" aria-label="The People Prop home" className="inline-flex items-center gap-2.5">
                <IconMark inverted size={28} />
                <span className="font-medium text-[14px] tracking-[0.02em] text-white">
                  The People Prop
                </span>
              </Link>
              <p className="mt-4 text-[13px] text-white/55 leading-relaxed max-w-xs">
                A proprietary trading firm built by traders, for traders. Regulated execution. Fair
                rules. Real payouts.
              </p>
            </div>

            {/* Product */}
            <nav aria-label="Product">
              <p className="text-[11px] tracking-eyebrow text-white/45 mb-4">Product</p>
              <ul className="space-y-2.5">
                {PRODUCT_LINKS.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-[14px] text-white/80 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Company */}
            <nav aria-label="Company">
              <p className="text-[11px] tracking-eyebrow text-white/45 mb-4">Company</p>
              <ul className="space-y-2.5">
                {COMPANY_LINKS.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-[14px] text-white/80 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Resources */}
            <nav aria-label="Resources">
              <p className="text-[11px] tracking-eyebrow text-white/45 mb-4">Resources</p>
              <ul className="space-y-2.5">
                {RESOURCE_LINKS.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-[14px] text-white/80 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Legal */}
            <nav aria-label="Legal">
              <p className="text-[11px] tracking-eyebrow text-white/45 mb-4">Legal</p>
              <ul className="space-y-2.5">
                {LEGAL_LINKS.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-[14px] text-white/80 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
            <ul className="flex flex-wrap items-center gap-2">
              {PAYMENT_METHODS.map((method) => (
                <li
                  key={method}
                  className="px-2.5 py-1 rounded-md border border-white/15 bg-white/[0.04] text-[10.5px] tracking-[0.06em] uppercase text-white/65"
                >
                  {method}
                </li>
              ))}
            </ul>
            <p className="text-[11.5px] text-white/45">© 2026 The People Prop. All rights reserved.</p>
          </div>

          {/* Disclaimer */}
          <p className="mt-6 text-[11px] text-white/35 leading-relaxed max-w-4xl">
            Trading leveraged products carries a high level of risk and may not be suitable for all
            investors. The People Prop is an educational evaluation platform — funded accounts are
            simulated capital. Past performance is not indicative of future results.
          </p>
        </div>
      </div>
    </footer>
  );
}

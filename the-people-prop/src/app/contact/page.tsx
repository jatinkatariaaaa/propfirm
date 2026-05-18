import type { Metadata } from "next";
import { Mail, MessageSquare, Clock, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with The People Prop team. Support, partnerships, press, and careers.",
};

const CONTACT_METHODS = [
  {
    icon: Mail,
    title: "Email support",
    desc: "For account issues, payout questions, and general support.",
    value: "support@thepeoplprop.com",
    href: "mailto:support@thepeoplprop.com",
  },
  {
    icon: MessageSquare,
    title: "Discord community",
    desc: "Join 14,000+ traders. Live chat, trade reviews, and announcements.",
    value: "discord.gg/thepeoplprop",
    href: "#",
  },
  {
    icon: Clock,
    title: "Response time",
    desc: "We aim to respond to all support tickets within 4 business hours.",
    value: "< 4 hours",
    href: null,
  },
  {
    icon: MapPin,
    title: "Headquarters",
    desc: "Registered in the United Kingdom. Operations across London, Dubai, and Singapore.",
    value: "London, UK",
    href: null,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-16 md:pt-24 pb-12 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-grid bg-grid-fade opacity-40 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex items-center gap-3 text-[11px] tracking-eyebrow font-medium mb-5 text-[var(--accent-700)]">
            <span className="h-px w-8 bg-[var(--accent)]/40" />
            Get In Touch
          </div>
          <h1 className="font-medium text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] tracking-[-0.03em] text-[var(--ink-950)] max-w-3xl">
            We&apos;re here to <span className="word-serif">help</span>.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] md:text-[18px] leading-[1.55] text-[var(--ink-700)]">
            Whether you have a question about your account, a partnership inquiry, or just want to
            say hello — reach out.
          </p>
        </div>
      </section>

      {/* Contact methods */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONTACT_METHODS.map(({ icon: Icon, title, desc, value, href }) => (
              <div key={title} className="surface-card rounded-2xl p-6">
                <span className="inline-grid place-items-center w-10 h-10 rounded-xl bg-[var(--accent-50)] text-[var(--accent-700)] border border-[rgba(14,124,92,0.18)] mb-4">
                  <Icon className="w-4 h-4" aria-hidden="true" strokeWidth={2.2} />
                </span>
                <h3 className="font-medium text-[16px] text-[var(--ink-950)] mb-2">{title}</h3>
                <p className="text-[13px] text-[var(--ink-500)] leading-relaxed mb-3">{desc}</p>
                {href ? (
                  <a
                    href={href}
                    className="text-[13px] font-medium text-[var(--accent-700)] hover:text-[var(--accent)] transition-colors"
                  >
                    {value}
                  </a>
                ) : (
                  <span className="text-[13px] font-medium text-[var(--ink-950)]">{value}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="py-16 bg-[var(--paper-2)] border-y border-[var(--border)]">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <h2 className="font-medium text-[2rem] md:text-[2.5rem] tracking-tight text-[var(--ink-950)] mb-8">
            Send us a <span className="word-serif">message</span>
          </h2>
          <form className="space-y-5" action="#">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-[13px] font-medium text-[var(--ink-700)] mb-1.5">
                  Full name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Marcus Adeyemi"
                  className="w-full h-11 rounded-xl border border-[var(--border-strong)] bg-white px-4 text-[14px] text-[var(--ink-950)] placeholder:text-[var(--ink-400)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-[13px] font-medium text-[var(--ink-700)] mb-1.5">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="you@trading.com"
                  className="w-full h-11 rounded-xl border border-[var(--border-strong)] bg-white px-4 text-[14px] text-[var(--ink-950)] placeholder:text-[var(--ink-400)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-[13px] font-medium text-[var(--ink-700)] mb-1.5">
                Subject
              </label>
              <select
                id="subject"
                className="w-full h-11 rounded-xl border border-[var(--border-strong)] bg-white px-4 text-[14px] text-[var(--ink-950)] focus:outline-none focus:border-[var(--accent)] transition-colors"
              >
                <option value="">Select a topic</option>
                <option value="support">Account support</option>
                <option value="payout">Payout question</option>
                <option value="partnership">Partnership / affiliate</option>
                <option value="press">Press inquiry</option>
                <option value="careers">Careers</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-[13px] font-medium text-[var(--ink-700)] mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                placeholder="Tell us how we can help..."
                className="w-full rounded-xl border border-[var(--border-strong)] bg-white px-4 py-3 text-[14px] text-[var(--ink-950)] placeholder:text-[var(--ink-400)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 font-medium h-11 px-6 text-[14px] rounded-full bg-[var(--accent)] text-white hover:bg-[var(--accent-700)] transition-all duration-200"
            >
              Send message
            </button>
          </form>
        </div>
      </section>

      {/* About section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-3 text-[11px] tracking-eyebrow font-medium mb-5 text-[var(--accent-700)]">
                <span className="h-px w-8 bg-[var(--accent)]/40" />
                About TPP
              </div>
              <h2 className="font-medium text-[2rem] md:text-[2.8rem] tracking-tight text-[var(--ink-950)] leading-[1.05]">
                Built by traders,
                <br />
                for <span className="word-serif">traders</span>.
              </h2>
              <p className="mt-5 text-[15px] text-[var(--ink-500)] leading-relaxed">
                The People Prop was founded in 2026 by a team of professional traders and fintech
                engineers who were frustrated with the existing prop firm landscape. We built the
                firm we always wanted to trade with.
              </p>
              <p className="mt-4 text-[15px] text-[var(--ink-500)] leading-relaxed">
                Our mission is simple: fund skilled traders with fair rules, fast payouts, and
                transparent terms. No hidden gotchas. No shifting goalposts.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "28,400+", label: "Funded traders" },
                { value: "$24.6M", label: "Paid out" },
                { value: "142", label: "Countries" },
                { value: "<24h", label: "Payout speed" },
              ].map(({ value, label }) => (
                <div key={label} className="surface-card rounded-2xl p-6 text-center">
                  <p className="font-medium text-[28px] tabular-nums tracking-tight text-[var(--ink-950)]">{value}</p>
                  <p className="mt-1 text-[12px] tracking-eyebrow text-[var(--ink-500)]">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

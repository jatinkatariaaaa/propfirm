import type { Metadata } from "next";
import Link from "next/link";
import { IconMark } from "@/components/IconMark";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your The People Prop trader dashboard.",
};

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 justify-center">
            <IconMark size={36} />
            <span className="font-medium text-[16px] tracking-[0.02em] text-[var(--ink-950)]">
              The People Prop
            </span>
          </Link>
          <h1 className="mt-6 font-medium text-[28px] tracking-tight text-[var(--ink-950)]">
            Welcome back
          </h1>
          <p className="mt-2 text-[14px] text-[var(--ink-500)]">
            Sign in to your trader dashboard
          </p>
        </div>

        {/* Form */}
        <div className="surface-elevated rounded-2xl p-7 md:p-8">
          <form className="space-y-4" action="#">
            <div>
              <label htmlFor="email" className="block text-[13px] font-medium text-[var(--ink-700)] mb-1.5">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@trading.com"
                className="w-full h-11 rounded-xl border border-[var(--border-strong)] bg-white px-4 text-[14px] text-[var(--ink-950)] placeholder:text-[var(--ink-400)] focus:outline-none focus:border-[var(--accent)] transition-colors"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="password" className="block text-[13px] font-medium text-[var(--ink-700)]">
                  Password
                </label>
                <Link href="#" className="text-[12px] text-[var(--accent-700)] hover:text-[var(--accent)] transition-colors">
                  Forgot password?
                </Link>
              </div>
              <input
                id="password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className="w-full h-11 rounded-xl border border-[var(--border-strong)] bg-white px-4 text-[14px] text-[var(--ink-950)] placeholder:text-[var(--ink-400)] focus:outline-none focus:border-[var(--accent)] transition-colors"
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center font-medium h-11 px-5 text-[14px] rounded-full bg-[var(--ink-950)] text-white hover:bg-[var(--ink-900)] transition-all duration-200 mt-2"
            >
              Sign in
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[var(--border)] text-center">
            <p className="text-[13px] text-[var(--ink-500)]">
              Don&apos;t have an account?{" "}
              <Link href="/challenges" className="font-medium text-[var(--accent-700)] hover:text-[var(--accent)] transition-colors">
                Get funded →
              </Link>
            </p>
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-6 flex items-center justify-center gap-4 text-[11px] text-[var(--ink-400)]">
          <span>256-bit SSL</span>
          <span>·</span>
          <span>SOC 2 compliant</span>
          <span>·</span>
          <span>GDPR ready</span>
        </div>
      </div>
    </div>
  );
}

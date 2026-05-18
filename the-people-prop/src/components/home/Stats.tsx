"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 28400, suffix: "+", label: "Funded traders", format: (n: number) => n.toLocaleString() },
  { value: 24.6, suffix: "M", prefix: "$", label: "Paid out in 2025", format: (n: number) => n.toFixed(1) },
  { value: 98, suffix: "%", label: "Payouts under 24h", format: (n: number) => n.toString() },
  { value: 142, suffix: "", label: "Countries served", format: (n: number) => n.toString() },
];

function useCountUp(target: number, duration = 1500, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration, start]);
  return value;
}

function StatItem({ value, suffix, prefix, label, format, started }: {
  value: number; suffix: string; prefix?: string; label: string;
  format: (n: number) => string; started: boolean;
}) {
  const count = useCountUp(value, 1800, started);
  return (
    <div className="text-center md:text-left">
      <div className="font-medium text-[44px] md:text-[62px] tabular-nums leading-none tracking-[-0.03em]">
        {prefix}{format(count)}{suffix}
      </div>
      <p className="mt-3 text-[13.5px] text-white/60 font-serif italic">{label}</p>
    </div>
  );
}

export function Stats() {
  const ref = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-20 md:py-28 bg-[var(--ink-950)] text-white overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(800px 300px at 50% 0%, rgba(14,124,92,0.22), transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <p className="text-center text-[11px] tracking-eyebrow text-white/45 mb-12">
          The People Prop · By the numbers
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {STATS.map((s) => (
            <StatItem key={s.label} {...s} started={started} />
          ))}
        </div>
      </div>
    </section>
  );
}

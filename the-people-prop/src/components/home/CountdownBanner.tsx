"use client";

import Link from "next/link";
import { Calendar } from "lucide-react";
import { useEffect, useState } from "react";

function getTimeLeft() {
  const target = new Date("2026-07-01T00:00:00Z").getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return { days, hours, minutes, seconds };
}

export function CountdownBanner() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    setTime(getTimeLeft());
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="relative -mt-2 mb-4 md:mb-0">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div
          className="relative rounded-2xl border border-[var(--border)] bg-white overflow-hidden"
          style={{ boxShadow: "var(--shadow-md)" }}
        >
          <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-[#D8F26B]" />
          <div className="relative px-5 md:px-8 py-5 md:py-6 flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center w-10 h-10 rounded-full bg-[var(--ink-950)] text-white shrink-0">
                <Calendar className="w-4 h-4" aria-hidden="true" strokeWidth={2.2} />
              </span>
              <div>
                <p className="text-[11px] tracking-eyebrow text-[var(--ink-500)] mb-0.5">
                  Founders&apos; Cohort opens in
                </p>
                <p className="text-[15px] font-medium text-[var(--ink-950)]">
                  July 1, 2026 · Limited to 1,000 traders
                </p>
              </div>
            </div>

            <ul className="flex items-center gap-3 md:gap-5 tabular-nums">
              {[
                { value: pad(time.days), label: "Days" },
                { value: pad(time.hours), label: "Hours" },
                { value: pad(time.minutes), label: "Min" },
                { value: pad(time.seconds), label: "Sec" },
              ].map(({ value, label }) => (
                <li key={label} className="flex flex-col items-center min-w-[44px]">
                  <span className="font-medium text-[22px] md:text-[26px] leading-none text-[var(--ink-950)]">
                    {value}
                  </span>
                  <span className="mt-1 text-[10px] tracking-eyebrow text-[var(--ink-400)]">{label}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/challenges"
              className="items-center justify-center gap-2 font-medium h-11 px-5 text-[14px] rounded-full bg-[var(--ink-950)] text-white hover:bg-[var(--ink-900)] shadow-[0_8px_24px_-12px_rgba(11,15,26,0.45)] active:scale-[0.985] hidden md:inline-flex transition-all duration-200"
            >
              Reserve My Spot
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

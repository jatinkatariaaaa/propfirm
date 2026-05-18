import { Check, MapPin } from "lucide-react";

const PAYOUTS = [
  { name: "Marcus A.", location: "Lagos, NG", amount: "+$18,420.00", cx: 200, cy: 150 },
  { name: "Sofía C.", location: "Madrid, ES", amount: "+$9,610.00", cx: 252, cy: 192 },
  { name: "Daniel P.", location: "Seoul, KR", amount: "+$24,300.00", cx: 132, cy: 264 },
  { name: "Aarav K.", location: "Mumbai, IN", amount: "+$6,140.00", cx: 290, cy: 218 },
];

const HUBS = [
  { city: "London", region: "EU HQ" },
  { city: "Dubai", region: "MENA" },
  { city: "Singapore", region: "APAC" },
  { city: "São Paulo", region: "LATAM" },
];

export function PayoutSection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="flex items-center gap-3 text-[11px] tracking-eyebrow font-medium mb-5 text-[var(--accent-700)] justify-center">
            <span className="h-px w-8 bg-[var(--accent)]/40" />
            Proof Of Payouts
          </div>
          <h2 className="font-medium tracking-[-0.025em] text-[2.4rem] md:text-[3.25rem] lg:text-[3.75rem] text-[var(--ink-950)]">
            Real traders. Real <span className="word-serif">payouts</span>.
            <br />
            Across 142 countries.
          </h2>
          <p className="mt-5 text-base md:text-lg leading-relaxed max-w-2xl text-[var(--ink-500)] mx-auto">
            $24.6M paid out and counting. Every payout verified on-chain or via bank confirmation.
          </p>
        </div>

        {/* Globe + payout cards */}
        <div className="relative mx-auto aspect-[1.4/1] max-w-3xl">
          {/* Simple globe SVG */}
          <svg viewBox="0 0 400 400" className="w-full h-full" aria-hidden="true">
            <defs>
              <radialGradient id="globe-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0E7C5C" stopOpacity="0.10" />
                <stop offset="100%" stopColor="#0E7C5C" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="200" cy="200" r="180" fill="url(#globe-glow)" />
            <circle cx="200" cy="200" r="170" fill="none" stroke="rgba(11,15,26,0.08)" strokeDasharray="2 4" />
            {/* Latitude lines */}
            {[120, 160, 200, 240, 280].map((cy) => (
              <ellipse key={cy} cx="200" cy={cy} rx={Math.sqrt(170 * 170 - (cy - 200) * (cy - 200))} ry="8" fill="none" stroke="rgba(11,15,26,0.05)" strokeWidth="1" />
            ))}
            {/* Longitude lines */}
            {[0, 45, 90, 135].map((angle) => (
              <ellipse key={angle} cx="200" cy="200" rx="8" ry="170" fill="none" stroke="rgba(11,15,26,0.05)" strokeWidth="1" transform={`rotate(${angle} 200 200)`} />
            ))}
            {/* Payout dots */}
            {PAYOUTS.map(({ name, cx, cy }) => (
              <g key={name}>
                <circle cx={cx} cy={cy} r="3" fill="#0E7C5C" />
                <circle cx={cx} cy={cy} r="9" fill="#0E7C5C" opacity="0.15" className="pulse-dot" />
              </g>
            ))}
          </svg>

          {/* Payout toast cards */}
          {PAYOUTS.map(({ name, location, amount }, i) => {
            const positions = [
              "absolute top-[10%] left-[2%]",
              "absolute top-[14%] right-[2%]",
              "absolute bottom-[12%] left-[6%]",
              "absolute bottom-[8%] right-[4%]",
            ];
            return (
              <div
                key={name}
                className={`${positions[i]} surface-card flex items-center gap-3 pl-2.5 pr-4 py-2`}
                style={{ boxShadow: "0 16px 30px -14px rgba(11,15,26,0.18)" }}
              >
                <span className="grid place-items-center w-8 h-8 rounded-full bg-[var(--accent)] text-white">
                  <Check className="w-3.5 h-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="text-[10.5px] tracking-eyebrow text-[var(--ink-400)]">
                    {name} · {location}
                  </p>
                  <p className="text-[13.5px] font-medium tabular-nums text-[var(--ink-950)]">{amount}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Regional hubs */}
        <div className="mt-12 md:mt-16 max-w-4xl mx-auto">
          <p className="text-center text-[11px] tracking-eyebrow text-[var(--ink-400)] mb-5">
            Regional Trader Hubs
          </p>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {HUBS.map(({ city, region }) => (
              <li key={city} className="surface-card flex items-center gap-3 px-4 py-3.5">
                <span className="grid place-items-center w-8 h-8 rounded-full bg-[var(--paper-2)] text-[var(--ink-700)]">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" strokeWidth={2.2} />
                </span>
                <div className="leading-tight">
                  <p className="text-[14px] font-medium text-[var(--ink-950)]">{city}</p>
                  <p className="text-[11px] text-[var(--ink-400)] tracking-eyebrow">{region}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

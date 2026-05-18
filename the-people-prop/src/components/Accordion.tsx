"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

interface AccordionItem {
  q: string;
  a: string;
  category?: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-white shadow-[0_1px_2px_rgba(11,15,26,0.04)]">
      {items.map(({ q, a }, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`acc-${i}-panel`}
              id={`acc-${i}-button`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-start justify-between gap-6 text-left px-5 md:px-7 py-5 md:py-6 group hover:bg-[var(--paper-2)]/60 transition-colors"
            >
              <span className="text-[16px] md:text-[17px] font-medium text-[var(--ink-950)] pr-4 leading-snug">
                {q}
              </span>
              <span
                className={`shrink-0 mt-0.5 grid place-items-center w-8 h-8 rounded-full border transition-all duration-300 ${
                  isOpen
                    ? "bg-[var(--accent)] border-[var(--accent)] rotate-45"
                    : "bg-white border-[var(--border-strong)] group-hover:border-[var(--ink-700)]"
                }`}
                aria-hidden="true"
              >
                <Plus
                  className={`w-4 h-4 transition-colors ${isOpen ? "text-white" : "text-[var(--ink-700)]"}`}
                  aria-hidden="true"
                  strokeWidth={2}
                />
              </span>
            </button>
            {isOpen && (
              <div
                id={`acc-${i}-panel`}
                role="region"
                aria-labelledby={`acc-${i}-button`}
                className="overflow-hidden"
              >
                <div className="px-5 md:px-7 pb-6 text-[var(--ink-500)] text-[15px] leading-relaxed max-w-3xl">
                  {a}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

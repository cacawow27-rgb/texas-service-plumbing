"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FAQEntry {
  question: string;
  answer: string;
  category?: string;
}

interface Props {
  items: FAQEntry[];
}

export function FAQAccordion({ items }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="rounded-xl border border-slate-200 bg-white overflow-hidden transition-shadow hover:shadow-sm"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <div>
                {item.category && (
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-secondary mb-0.5">
                    {item.category}
                  </span>
                )}
                <span className="text-base font-bold text-navy">{item.question}</span>
              </div>
              <ChevronDown
                className={`h-5 w-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-secondary" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

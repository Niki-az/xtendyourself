"use client";

import { useState } from "react";

export type FAQItem = { question: string; answer: string };

export default function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-teal-dark/10 overflow-hidden rounded-lg bg-white shadow-sm">
      {items.map((item, i) => (
        <div key={item.question}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            aria-controls={`faq-answer-${i}`}
            className="flex w-full items-center justify-between px-6 py-4 text-left font-semibold text-teal-dark"
          >
            {item.question}
            <span className="ml-4 text-orange" aria-hidden="true">
              {open === i ? "−" : "+"}
            </span>
          </button>
          {open === i && (
            <p id={`faq-answer-${i}`} className="px-6 pb-5 text-sm text-ink/75">
              {item.answer}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

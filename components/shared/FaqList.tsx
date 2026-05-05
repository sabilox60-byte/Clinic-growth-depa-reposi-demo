"use client";

import { useState } from "react";

interface FaqListProps {
  faqs: string[][];
}

export default function FaqList({ faqs }: FaqListProps) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="faq-list">
      {faqs.map(([q, a], i) => (
        <div key={i} className={`faq-item${open === i ? " open" : ""}`}>
          <button
            className="faq-q"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span>{q}</span>
            <span className="plus" aria-hidden>+</span>
          </button>
          <div className="faq-a">
            <p>{a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

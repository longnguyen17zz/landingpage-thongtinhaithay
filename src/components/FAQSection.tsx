import { useState } from 'react';
import { faqs } from '../content/siteContent';
import { track } from '../lib/analytics';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-surface-alt py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center text-2xl font-extrabold text-navy sm:text-3xl">
          Câu hỏi thường gặp
        </h2>

        <div className="mt-8 flex flex-col gap-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;
            return (
              <div key={faq.question} className="overflow-hidden rounded-card bg-white shadow-card">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => {
                      const next = isOpen ? null : i;
                      setOpenIndex(next);
                      if (next !== null) track('faq_open', { question: String(i) });
                    }}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-navy sm:text-base"
                  >
                    {faq.question}
                    <span
                      className={`shrink-0 text-pps-red transition-transform ${isOpen ? 'rotate-45' : ''}`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm text-ink/70">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

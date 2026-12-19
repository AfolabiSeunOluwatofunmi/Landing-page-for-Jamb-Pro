import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/landingData';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-[0_6px_24px_rgba(10,25,49,0.05)]">
      {FAQS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="px-5 sm:px-7">
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${item.id}`}
              className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <span className="text-base font-semibold text-[#0A1931] sm:text-lg">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#0A1931] transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#9A7B16]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              id={`faq-answer-${item.id}`}
              className={`overflow-hidden transition-all duration-200 ${
                isOpen ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <p className="text-[15px] leading-relaxed text-slate-600 sm:text-base">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

import { ReactNode } from 'react';
import { linkPhones } from '@/components/tracking/PhoneLink';

interface FaqListProps {
  faqs: { question: string; answer: ReactNode }[];
  /** Index of the row that starts open. Pass -1 for none. */
  defaultOpen?: number;
  className?: string;
}

// Accordion rows built on <details>, so every answer is in the server-rendered
// HTML and the rows work without JavaScript. One thin divider between
// questions, no outer box.
export default function FaqList({ faqs, defaultOpen = 0, className = '' }: FaqListProps) {
  return (
    <div className={className}>
      {faqs.map((faq, index) => (
        <details
          key={index}
          className={`faq-row ${index > 0 ? 'border-t border-line' : ''}`}
          open={index === defaultOpen}
        >
          <summary className="flex items-start justify-between gap-6 py-5">
            <h3 className="text-lg font-bold tracking-normal">{faq.question}</h3>
            <svg
              className="faq-chevron mt-1.5 h-5 w-5 flex-shrink-0 text-ink"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="square" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <div className="pb-6 pr-11 max-w-[70ch] text-ink-soft">
            {typeof faq.answer === 'string' ? linkPhones(faq.answer) : faq.answer}
          </div>
        </details>
      ))}
    </div>
  );
}

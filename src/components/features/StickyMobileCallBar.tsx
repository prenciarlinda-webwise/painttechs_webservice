import { BUSINESS_INFO } from '@/lib/constants';
import PhoneLink from '@/components/tracking/PhoneLink';
import { QuoteFormTrigger } from '@/components/features/QuoteFormButton';

// `whatsappMessage` retained for backwards compatibility; no longer used.
interface StickyMobileCallBarProps {
  whatsappMessage?: string;
}

// Flat bar fixed to the bottom of the screen on phones: Call and Get Quote.
export default function StickyMobileCallBar(_: StickyMobileCallBarProps = {}) {
  return (
    <>
      {/* Leave room under the footer so the bar never covers its last line. */}
      <style>{'@media (max-width: 767px) { body { padding-bottom: 4.75rem; } }'}</style>
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-line p-3">
        <div className="grid grid-cols-2 gap-3">
          <PhoneLink
            location="sticky"
            className="btn btn-primary"
            aria-label={`Call ${BUSINESS_INFO.phone}`}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            Call
          </PhoneLink>
          <QuoteFormTrigger promoTag="sticky-mobile" className="btn btn-outline">
            Get Quote
          </QuoteFormTrigger>
        </div>
      </div>
    </>
  );
}

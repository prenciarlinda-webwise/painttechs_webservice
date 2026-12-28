'use client';

import { useEffect, useState } from 'react';
import QuickQuoteForm from '@/components/features/QuickQuoteForm';
import { BUSINESS_INFO } from '@/lib/constants';
import PhoneLink from '@/components/tracking/PhoneLink';

const SESSION_KEY = 'ptStillLookingShown';
const DWELL_MS = 60000;

interface StillLookingPopupProps {
  locationName?: string;
  promoTag: string;
}

// Not rendered anywhere since the 2026-12 restyle (interrupting popups were
// removed site-wide); kept for reference.
// Dwell-time popup for service/location pages: if someone lingers 60s without
// converting, offer a direct call as a lower-friction alternative to the quote form.
export default function StillLookingPopup({ locationName = 'Jacksonville', promoTag }: StillLookingPopupProps) {
  const [visible, setVisible] = useState(false);
  const [showQuoteForm, setShowQuoteForm] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return;
    const timer = setTimeout(() => {
      setVisible(true);
      sessionStorage.setItem(SESSION_KEY, '1');
    }, DWELL_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVisible(false);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Need help finding something?"
      className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6 sm:py-10 bg-black/60 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) setVisible(false);
      }}
    >
      <div className="relative w-full max-w-md mx-auto">
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Close"
          className="absolute top-2 right-2 z-10 w-9 h-9 flex items-center justify-center text-ink hover:text-cobalt transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {showQuoteForm ? (
          <QuickQuoteForm locationName={locationName} promoTag={promoTag} />
        ) : (
          <div className="w-full max-w-md bg-white p-6 md:p-8">
            <h3>Can&apos;t find what you&apos;re looking for?</h3>
            <p className="mt-2 text-ink-soft">
              Skip the search — talk to a real Paint-Techs estimator right now.
            </p>
            <div className="mt-6 space-y-3">
              <PhoneLink location="body" className="btn btn-primary w-full">
                Call now — {BUSINESS_INFO.phone}
              </PhoneLink>
              <button type="button" onClick={() => setShowQuoteForm(true)} className="btn btn-outline w-full">
                Or get a free quote instead
              </button>
            </div>
            <p className="mt-4 text-sm text-ink-soft">{BUSINESS_INFO.hours.display}</p>
          </div>
        )}
      </div>
    </div>
  );
}

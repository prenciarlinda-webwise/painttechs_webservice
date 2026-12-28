'use client';

import { BUSINESS_INFO } from '@/lib/constants';
import { Container } from '@/components/ui';
import PhoneLink from '@/components/tracking/PhoneLink';
import QuoteFormButton from '@/components/features/QuoteFormButton';

interface WhatsAppCTAProps {
  title?: string;
  subtitle?: string;
  // `message` retained for backwards compatibility with existing callers.
  // Not used since WhatsApp is no longer a primary CTA.
  message?: string;
  variant?: 'default' | 'compact';
}

// The closing band: heading, one sentence, two buttons. One per page.
export default function WhatsAppCTA({
  title = 'Ready to get started?',
  subtitle = 'Request a free quote and a Paint-Techs estimator will reply within 24 hours.',
  variant = 'default',
}: WhatsAppCTAProps) {
  const compact = variant === 'compact';

  return (
    <section className={`bg-night text-white ${compact ? 'py-12' : 'py-16 md:py-24'}`}>
      <Container>
        {compact ? <h3>{title}</h3> : <h2>{title}</h2>}
        <p className="mt-4 max-w-[52ch] text-lg text-night-soft">{subtitle}</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <QuoteFormButton
            variant="primary"
            size="lg"
            title="Request a free painting quote"
            promoTag={compact ? 'cta-compact' : 'cta-default'}
          >
            Get Free Quote
          </QuoteFormButton>
          <PhoneLink
            location="body"
            className="btn btn-outline-light btn-lg"
            target="_blank"
            rel="noopener noreferrer"
            title="Call Jacksonville Painters"
          >
            Call {BUSINESS_INFO.phone}
          </PhoneLink>
        </div>
      </Container>
    </section>
  );
}

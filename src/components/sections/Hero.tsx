import Image from 'next/image';
import { Container } from '@/components/ui';
import { BUSINESS_INFO } from '@/lib/constants';
import PhoneLink from '@/components/tracking/PhoneLink';
import QuoteFormButton from '@/components/features/QuoteFormButton';

interface HeroProps {
  title?: string;
  subtitle?: string;
}

// Homepage hero: one finished exterior as the full background under a single
// flat overlay, then the h1, one paragraph and the two buttons. Nothing else.
export default function Hero({
  title = 'Professional Painting Services in Jacksonville, FL',
  subtitle = 'Transform your home or business with Paint-Techs LLC. Expert painters delivering flawless results with premium paints and exceptional craftsmanship.',
}: HeroProps) {
  return (
    <section className="relative flex min-h-[560px] items-end bg-night text-white md:h-[min(80vh,780px)] md:min-h-[600px]">
      <Image
        src="/images/hero-painting-jacksonville-fl-2.webp"
        alt="Professional Jacksonville painters finishing an exterior house painting project"
        title="Jacksonville Painters - Professional House Painting Services"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-night/60" />

      <Container className="relative">
        <div className="max-w-[56rem] pt-24 pb-14 md:pb-20">
          <h1 className="[text-wrap:wrap]">{title}</h1>
          <p className="mt-6 max-w-[58ch] text-lg md:text-xl">{subtitle}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <QuoteFormButton
              variant="primary"
              size="lg"
              title="Request a free painting quote"
              promoTag="hero"
            >
              Get Free Quote
            </QuoteFormButton>
            <PhoneLink
              location="hero"
              className="btn btn-outline-light btn-lg"
              target="_blank"
              rel="noopener noreferrer"
              title="Call Jacksonville Painters"
            >
              Call {BUSINESS_INFO.phone}
            </PhoneLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

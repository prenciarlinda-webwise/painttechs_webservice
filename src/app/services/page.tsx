import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Container, PageHero, CropImage, FaqList } from '@/components/ui';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import WhatsAppCTA from '@/components/features/WhatsAppCTA';
import QuoteFormButton from '@/components/features/QuoteFormButton';
import PhoneLink from '@/components/tracking/PhoneLink';
import JsonLd from '@/components/seo/JsonLd';
import { generateMetadata } from '@/lib/metadata';
import { generateServicesListSchema, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/schema';
import { servicesData } from '@/data/services';
import { locationsData } from '@/data/locations';
import { BUSINESS_INFO } from '@/lib/constants';

// Retargeted 2026-07-07: this page was invisible in the SEMrush export entirely (home
// page was incidentally capturing "painting services jacksonville" at pos 49 instead).
// Title already includes the brand so the sitewide metadata template doesn't append it
// a second time (see src/lib/metadata.ts fullTitle check).
export const metadata: Metadata = generateMetadata({
  title: 'Painting Services in Jacksonville, FL - Paint-Techs LLC',
  description: `Painting services in Jacksonville, FL from a licensed painting company: interior, exterior, cabinet, pool deck and commercial. Free quotes: ${BUSINESS_INFO.phone}`,
  path: '/services',
});

const servicesPageFAQs = [
  {
    question: 'What painting services does Paint-Techs LLC offer in Jacksonville?',
    answer: 'Paint-Techs LLC is a full-service painting company in Jacksonville, FL offering interior painting, exterior painting, kitchen cabinet refinishing, pool deck painting and staining, and commercial painting. The same in-house crew handles every service, so you are never handed off to a subcontractor mid-project.',
  },
  {
    question: 'How do I choose the right painting company in Jacksonville?',
    answer: 'Confirm the painting company is licensed and insured, ask for a written, itemized, fixed-price estimate rather than a rough verbal number, and check recent Google reviews from your own neighborhood. Paint-Techs LLC is licensed and insured with a 5.0-star rating across 52 Google reviews, and every estimate is free, on-site, and in writing.',
  },
  {
    question: 'How much do painting services cost in Jacksonville?',
    answer: 'Interior painting typically runs $3-7 per square foot, exterior painting $4-9 per square foot, and cabinet refinishing $80-150 per door. Most whole-house projects in Jacksonville fall between $3,500 and $12,000 depending on size, prep, and paint line. Every Paint-Techs LLC estimate is free and itemized so you can compare against other painting services in Jacksonville.',
  },
  {
    question: 'Are Paint-Techs LLC local painters for residential painting in Jacksonville?',
    answer: 'Yes — Paint-Techs LLC is a team of local painters based in Jacksonville, FL, not a national franchise. We provide residential painting services for interior, exterior, and cabinet projects throughout Duval County and Northeast Florida, with the same in-house crew handling every job from estimate to final walkthrough.',
  },
];

const serviceImages: Record<string, string> = {
  'interior-painting': '/images/interior-living-room-sage-green-accent-wall.webp',
  'exterior-painting': '/images/exterior-painting-nocatee-fl-1.webp',
  'cabinet-painting': '/images/cabinet-painting-before-after-nocatee-before-after.webp',
  'pool-deck-painting-staining': '/images/deck-painting-services-nocatee-fl.webp',
  'commercial-painting': '/images/commercial-painting-services-retail-space.webp',
};

const whyChoose = [
  {
    title: 'Licensed & Insured',
    body: (
      <>
        Fully licensed and insured painting contractor. Your property is protected throughout the project, and our crews follow{' '}
        <a
          href="https://www.epa.gov/lead/renovation-repair-and-painting-program-contractors"
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          EPA Lead-Safe (RRP) practices
        </a>{' '}
        on every pre-1978 home.
      </>
    ),
  },
  {
    title: 'Premium Quality',
    body: 'We use top-tier paints from Sherwin-Williams, Benjamin Moore, and PPG for lasting results.',
  },
  {
    title: 'Fast Turnaround',
    body: 'Efficient project completion without sacrificing quality. We respect your time and schedule.',
  },
];

const processSteps = [
  { step: 1, title: 'Free Estimate', desc: 'We visit your property and provide a detailed, no-obligation quote.' },
  { step: 2, title: 'Color Selection', desc: 'Our team helps you choose perfect colors for your space.' },
  { step: 3, title: 'Preparation', desc: 'Thorough surface prep ensures paint adhesion and longevity.' },
  { step: 4, title: 'Expert Painting', desc: 'Our skilled painters apply premium paints with precision.' },
  { step: 5, title: 'Final Inspection', desc: 'We walk through together to ensure your complete satisfaction.' },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={generateServicesListSchema()} />
      <JsonLd data={generateFAQSchema(servicesPageFAQs)} />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'Services', url: `${BUSINESS_INFO.website}/services` },
        ])}
      />
      <Breadcrumbs items={[{ label: 'Services' }]} />

      <PageHero
        title="Painting Services in Jacksonville, FL"
        description={
          <>
            Paint-Techs LLC is a licensed painting company offering interior, exterior, cabinet, pool deck, and commercial painting services throughout Jacksonville and Northeast Florida, backed by a 5.0-star rating across {BUSINESS_INFO.aggregateRating.reviewCount} Google reviews.
          </>
        }
        image={{
          src: '/images/hero-painting-jacksonville-fl-3.webp',
          alt: 'White stucco home with a brown roof and paver driveway',
        }}
      >
        <QuoteFormButton variant="primary" size="lg" title="Request a free painting quote" promoTag="services-hero">
          Get Free Quote
        </QuoteFormButton>
        <PhoneLink location="hero" className="btn btn-outline-light btn-lg" target="_blank" rel="noopener noreferrer">
          Call {BUSINESS_INFO.phone}
        </PhoneLink>
      </PageHero>

      {/* Direct-answer block for "painting services jacksonville" / "painting company jacksonville" AEO/AI-Overview intent,
          then the services: two large photo tiles, then three */}
      <section className="section bg-white">
        <Container>
          <h2 className="max-w-[24ch]">What painting company should I hire in Jacksonville?</h2>
          <p className="mt-6 text-lg max-w-[70ch]">
            Choose a Jacksonville painting company that is licensed and insured, gives a free written estimate with a fixed price, and shows recent local reviews. Paint-Techs LLC meets all three: licensed and insured since {BUSINESS_INFO.foundedYear}, free on-site estimates daily until 10 PM, and a 5.0-star rating across {BUSINESS_INFO.aggregateRating.reviewCount} Google reviews across Jacksonville and Northeast Florida.
          </p>

          <div className="mt-16 md:mt-20 grid md:grid-cols-6 gap-x-8 gap-y-16">
            {servicesData.map((service, index) => (
              <Link
                key={service.id}
                href={`/${service.slug}`}
                className={`group block ${index < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}
              >
                <div className="overflow-hidden">
                  {service.slug === 'cabinet-painting' ? (
                    <CropImage
                      src={serviceImages[service.slug]}
                      alt={`${service.name} in Jacksonville FL`}
                      sourceWidth={1024}
                      sourceHeight={1024}
                      crop={{ x: 520, y: 330, width: 489, height: 367 }}
                      sizes="(min-width: 768px) 800px, 200vw"
                    />
                  ) : (
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={serviceImages[service.slug]}
                        alt={`${service.name} in Jacksonville FL`}
                        fill
                        sizes={index < 2 ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 33vw, 100vw'}
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
                <h2 className="mt-6 text-2xl">{service.name}</h2>
                <p className="mt-3 text-ink-soft">{service.description}</p>
                <ul className="list-square mt-4 space-y-1.5 text-sm">
                  {service.benefits.slice(0, 4).map((benefit, benefitIndex) => (
                    <li key={benefitIndex}>{benefit}</li>
                  ))}
                </ul>
                <span className="link inline-block mt-5">Learn more</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Service areas, then the map */}
      <section className="section bg-primer">
        <Container>
          <h2>Service areas across Northeast Florida</h2>
          <p className="lead mt-4">
            Every service above runs in each of these communities. Click a location to see local pricing, neighborhood specifics, and recent projects.
          </p>
          <ul className="mt-10 grid grid-cols-2 md:grid-cols-5 gap-x-8 gap-y-6">
            {locationsData.map((location) => (
              <li key={location.slug}>
                <Link href={`/${location.slug}-house-painters`} className="link">
                  {location.name}
                </Link>
                <span className="block mt-1 text-sm text-ink-soft">{location.county}</span>
              </li>
            ))}
          </ul>
          <iframe
            src="https://maps.google.com/maps?q=Paint-Techs+LLC+Painting+Company+Jacksonville+FL&z=11&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Paint-Techs LLC service area map"
            className="block w-full mt-12"
          ></iframe>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="section bg-white">
        <Container>
          <h2>Why Choose Paint-Techs?</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-x-10 gap-y-10">
            {whyChoose.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p className="mt-3 text-ink-soft">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Our Process */}
      <section className="section bg-primer">
        <Container>
          <h2>Our Painting Process</h2>
          <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-12">
            {processSteps.map((item) => (
              <li key={item.step} className={item.step === 5 ? 'sm:col-span-2 lg:col-span-1' : undefined}>
                <p className="text-4xl font-extrabold" aria-hidden="true">
                  {item.step}
                </p>
                <h3 className="mt-3">{item.title}</h3>
                <p className="mt-2 text-ink-soft">{item.desc}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FAQ */}
      <section className="section bg-white">
        <Container>
          <h2>Painting services FAQs</h2>
          <p className="lead mt-4">Common questions from Jacksonville homeowners and businesses before booking.</p>
          <FaqList faqs={servicesPageFAQs} className="mt-10 max-w-[860px]" />
        </Container>
      </section>

      <WhatsAppCTA />
    </>
  );
}

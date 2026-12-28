import { Metadata } from 'next';
import { Fragment, ReactNode } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Container, Button, PageHero } from '@/components/ui';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import WhatsAppCTA from '@/components/features/WhatsAppCTA';
import QuickQuoteForm from '@/components/features/QuickQuoteForm';
import PaintChipFAQ from '@/components/features/PaintChipFAQ';
import StickyMobileCallBar from '@/components/features/StickyMobileCallBar';
import GoogleReviewsEmbed from '@/components/features/GoogleReviewsEmbed';
import ServiceInLocation from '@/components/sections/ServiceInLocation';
import WhyHireSection from '@/components/sections/WhyHireSection';
import ServicesShowcase from '@/components/sections/ServicesShowcase';
import RelatedArticles from '@/components/sections/RelatedArticles';
import JsonLd from '@/components/seo/JsonLd';
import {
  generateLocationBusinessSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
  LOCATION_DATA,
} from '@/lib/schema';
import { locationsData, getLocationBySlug } from '@/data/locations';
import { getSortedTestimonials } from '@/data/testimonials';
import { BUSINESS_INFO } from '@/lib/constants';
import PhoneLink from '@/components/tracking/PhoneLink';

// Renders **bold** runs inside a line of the long description.
function renderInline(text: string): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>
  );
}

// The long description is light markdown: "## " headings, "- " list lines,
// "**Label:** text" lines and plain paragraphs, with blank lines between blocks.
function renderLongDescription(text: string): ReactNode[] {
  return text.split('\n\n').map((block, blockIndex) => {
    if (block.startsWith('## ')) {
      return (
        <h2
          key={blockIndex}
          className="mt-12 mb-4 text-[length:clamp(1.6rem,1vw_+_1.35rem,2rem)] leading-[1.15]"
        >
          {block.replace('## ', '')}
        </h2>
      );
    }

    const nodes: ReactNode[] = [];
    let listItems: string[] = [];
    const flushList = () => {
      if (listItems.length === 0) return;
      nodes.push(
        <ul key={`list-${nodes.length}`} className="list-square space-y-2 mb-5">
          {listItems.map((item, i) => (
            <li key={i}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      listItems = [];
    };

    block.split('\n').forEach((line) => {
      if (!line) return;
      if (line.startsWith('- ')) {
        listItems.push(line.replace('- ', ''));
        return;
      }
      flushList();
      const labelled = line.startsWith('**') && line.includes(':**') ? line.match(/^\*\*(.+?):\*\*\s*(.*)$/) : null;
      if (labelled) {
        nodes.push(
          <p key={`line-${nodes.length}`} className="mb-5">
            <strong>{labelled[1]}.</strong> {labelled[2]}
          </p>
        );
        return;
      }
      nodes.push(
        <p key={`line-${nodes.length}`} className="mb-5">
          {line}
        </p>
      );
    });
    flushList();

    return <Fragment key={blockIndex}>{nodes}</Fragment>;
  });
}

interface LocationPageProps {
  params: Promise<{ location: string }>;
}

export async function generateStaticParams() {
  return locationsData.map((location) => ({
    location: `${location.slug}-house-painters`,
  }));
}

const slugFromParam = (param: string) => param.replace(/-house-painters$/, '');

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { location } = await params;
  const slug = slugFromParam(location);
  const locationData = getLocationBySlug(slug);

  if (!locationData) {
    return { title: 'Location Not Found' };
  }

  const canonicalUrl = `${BUSINESS_INFO.website}/${location}`;
  const ogImage = `${BUSINESS_INFO.website}${locationData.heroImage || '/images/hero-painting-jacksonville-fl-1.webp'}`;

  return {
    title: locationData.metaTitle,
    description: locationData.metaDescription,
    alternates: { canonical: canonicalUrl },
    // Per client direction 2026-05-09: no meta keywords on location pages — we don't surface our keyword strategy.
    openGraph: {
      title: locationData.metaTitle,
      description: locationData.metaDescription,
      url: canonicalUrl,
      type: 'website',
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${locationData.name} painters - Paint-Techs LLC` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: locationData.metaTitle,
      description: locationData.metaDescription,
      images: [ogImage],
    },
  };
}

export default async function LocationPage({ params }: LocationPageProps) {
  const { location } = await params;
  const slug = slugFromParam(location);
  const locationData = getLocationBySlug(slug);

  if (!locationData) {
    notFound();
  }

  const sortedReviews = getSortedTestimonials();
  const localReviews = sortedReviews.filter((t) =>
    t.location.toLowerCase().includes(locationData.name.toLowerCase())
  );
  const reviewsToShow = localReviews.length >= 3 ? localReviews : sortedReviews;

  const postalCodes = (LOCATION_DATA[locationData.slug]?.postalCodes || []).slice(0, 4);

  const nearbyMap: Record<string, string[]> = {
    jacksonville: ['orange-park', 'jacksonville-beach', 'atlantic-beach', 'middleburg'],
    nocatee: ['ponte-vedra-beach', 'st-augustine', 'jacksonville', 'jacksonville-beach'],
    'ponte-vedra-beach': ['nocatee', 'jacksonville-beach', 'atlantic-beach', 'st-augustine'],
    'jacksonville-beach': ['atlantic-beach', 'ponte-vedra-beach', 'jacksonville', 'nocatee'],
    'atlantic-beach': ['jacksonville-beach', 'jacksonville', 'ponte-vedra-beach', 'fernandina-beach'],
    'st-augustine': ['nocatee', 'ponte-vedra-beach', 'jacksonville-beach', 'jacksonville'],
    'fernandina-beach': ['yulee', 'atlantic-beach', 'jacksonville', 'jacksonville-beach'],
    middleburg: ['orange-park', 'jacksonville', 'fernandina-beach', 'yulee'],
    'orange-park': ['middleburg', 'jacksonville', 'jacksonville-beach', 'st-augustine'],
    yulee: ['fernandina-beach', 'jacksonville', 'atlantic-beach', 'orange-park'],
  };
  const nearbyLocations = (nearbyMap[locationData.slug] || [])
    .map((s) => locationsData.find((l) => l.slug === s))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const heroAccent = locationData.heroAccent || `${locationData.name}, FL`;
  const heroSubtitle = locationData.heroSubtitle || locationData.description;
  const aeoAnswer = locationData.aeoAnswer;
  const sil = locationData.serviceInLocation;
  const faqs = locationData.faqs;
  const whyHireCards = locationData.whyHireCards;
  const whyHireHeading = locationData.whyHireHeading;
  const servicesShowcase = locationData.servicesShowcase_block;

  return (
    <>
      <JsonLd
        data={generateLocationBusinessSchema(
          locationData.name,
          locationData.slug,
          locationData.description,
          locationData.county,
          locationData.neighborhoods
        )}
      />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'Service Areas', url: `${BUSINESS_INFO.website}/areas-we-serve` },
          { name: `${locationData.name} Painters`, url: `${BUSINESS_INFO.website}/${location}` },
        ])}
      />
      {faqs && faqs.length > 0 && <JsonLd data={generateFAQSchema(faqs)} />}

      <Breadcrumbs
        items={[
          { label: 'Service Areas', href: '/areas-we-serve' },
          { label: `${locationData.name} Painters` },
        ]}
      />

      <PageHero
        title={<>Painters in {heroAccent}</>}
        description={<p>{heroSubtitle}</p>}
        image={{
          src: locationData.heroImage || '/images/hero-painting-jacksonville-fl-1.webp',
          alt: `${locationData.name} painters - Paint-Techs LLC`,
        }}
      >
        <Button href="#quote" variant="primary" size="lg">
          Get a free quote
        </Button>
        <PhoneLink location="hero" className="btn btn-outline-light btn-lg" target="_blank" rel="noopener noreferrer">
          Call {BUSINESS_INFO.phone}
        </PhoneLink>
      </PageHero>

      {/* Direct answer, long description and the quote form.
          On phones the form sits between the answer and the long copy. */}
      <section className="section bg-white">
        <Container>
          <div className="grid lg:grid-cols-12 gap-x-8 gap-y-12">
            {aeoAnswer && (
              <div className="lg:col-span-7">
                <h2>{aeoAnswer.question}</h2>
                <p className="mt-6 text-lg">{aeoAnswer.answer}</p>
              </div>
            )}

            <aside id="quote" className="scroll-mt-24 lg:col-span-4 lg:col-start-9 lg:row-span-2">
              <div className="lg:sticky lg:top-24">
                <QuickQuoteForm locationName={locationData.name} promoTag={`${locationData.slug}-hero`} />
              </div>
            </aside>

            <div className="lg:col-span-7">
              <div className="[&>h2:first-child]:mt-0">{renderLongDescription(locationData.longDescription)}</div>

              <ul className="list-square space-y-2 mt-10 font-semibold">
                {locationData.highlights.map((highlight, index) => (
                  <li key={index}>{highlight}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* {Service} in {Location} block */}
      {sil && (
        <ServiceInLocation
          heading={sil.heading}
          paragraph={sil.paragraph}
          mapEmbedSrc={sil.mapEmbedSrc}
          postalCodes={postalCodes}
          driveTimeFromHQ={locationData.driveTimeFromHQ}
        />
      )}

      {/* Services showcase — services-first emphasis per client direction
          (interior, exterior, cabinet, pool deck, commercial). The SIL block
          above already covers neighborhood/local-area signal inline, so this
          section is intentionally service-focused, not geography-focused. */}
      {servicesShowcase && <ServicesShowcase block={servicesShowcase} />}

      {/* Why hire — extracted from longDescription */}
      {whyHireCards && whyHireCards.length > 0 && whyHireHeading && (
        <WhyHireSection heading={whyHireHeading} cards={whyHireCards} />
      )}

      {/* Google reviews */}
      <section className="section bg-white">
        <Container>
          <h2 className="mb-10 md:mb-14 max-w-[24ch]">Google reviews from {locationData.name} customers</h2>
          <GoogleReviewsEmbed reviews={reviewsToShow.slice(0, 6)} />
        </Container>
      </section>

      {/* FAQ */}
      {faqs && faqs.length > 0 && (
        <section className="section bg-primer">
          <Container>
            <PaintChipFAQ
              faqs={faqs}
              heading={`${locationData.name} painters FAQs`}
              subheading={`Real questions from ${locationData.name} homeowners. Same crew answering them on the estimate.`}
            />
          </Container>
        </section>
      )}

      {/* Nearby areas */}
      {nearbyLocations.length > 0 && (
        <section className="py-16 md:py-20 bg-white">
          <Container>
            <h2>Service areas near {locationData.name}</h2>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-lg">
              {nearbyLocations.map((loc) => (
                <li key={loc.slug}>
                  <Link href={`/${loc.slug}-house-painters`} className="link">
                    {loc.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/areas-we-serve" className="link">
                  All service areas
                </Link>
              </li>
            </ul>
          </Container>
        </section>
      )}

      <RelatedArticles
        slugs={['house-painting-cost', 'best-time-of-year-to-paint-house', 'how-to-choose-a-painting-contractor']}
        subtitle={`Painting tips and cost guides for ${locationData.name} homeowners.`}
      />

      <WhatsAppCTA
        title={`Ready to repaint your ${locationData.name} home?`}
        subtitle={`Free, no-obligation estimate. Open daily until 10 PM.`}
        message={`Hi! I'm looking for painting services in ${locationData.name}. Can I get a free quote?`}
      />

      <StickyMobileCallBar
        whatsappMessage={`Hi! I'm looking for painting services in ${locationData.name}. Can I get a free quote?`}
      />
    </>
  );
}

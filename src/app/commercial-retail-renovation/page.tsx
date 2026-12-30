import Link from 'next/link';
import { BUSINESS_INFO } from '@/lib/constants';
import { Container, PageHero } from '@/components/ui';
import PhoneLink from '@/components/tracking/PhoneLink';
import WhatsAppLink from '@/components/tracking/WhatsAppLink';
import QuoteFormButton from '@/components/features/QuoteFormButton';
import WhatsAppCTA from '@/components/features/WhatsAppCTA';
import ProjectGallery from '@/components/pages/ProjectGallery';
import JsonLd from '@/components/seo/JsonLd';
import { generateProjectSchema, generateBreadcrumbSchema } from '@/lib/schema';

const projectImages = [
  {
    src: '/images/commercial-painting-before-orange-walls.webp',
    alt: 'Commercial retail renovation before - orange walls Jacksonville FL',
    title: 'Before: Original Orange Walls',
    category: 'before',
  },
  {
    src: '/images/commercial-painting-after-orange-accent.webp',
    alt: 'Commercial retail renovation before - orange accent wall Jacksonville FL',
    title: 'Before: Orange Accent Wall',
    category: 'before',
  },
  {
    src: '/images/commercial-painting-before-wall-prep.webp',
    alt: 'Commercial retail renovation before - wall preparation Jacksonville FL',
    title: 'Before: Wall Prep Stage',
    category: 'before',
  },
  {
    src: '/images/commercial-interior-painting-completed.webp',
    alt: 'Commercial retail renovation completed Jacksonville FL',
    title: 'After: Interior Complete',
    category: 'after',
  },
  {
    src: '/images/commercial-painting-before-retail-prep.webp',
    alt: 'Commercial retail renovation before - retail space preparation Jacksonville FL',
    title: 'Before: Retail Space Prep',
    category: 'before',
  },
  {
    src: '/images/commercial-painting-retail-store-dark-walls.webp',
    alt: 'Commercial retail renovation with dark accent walls Jacksonville FL',
    title: 'After: Dark Accent Walls',
    category: 'after',
  },
  {
    src: '/images/commercial-painting-before-demolition.webp',
    alt: 'Commercial retail renovation before - demolition Jacksonville FL',
    title: 'Before: Demo & Prep',
    category: 'before',
  },
  {
    src: '/images/commercial-painting-services-retail-space.webp',
    alt: 'Commercial retail renovation completed Jacksonville FL',
    title: 'After: Retail Space Complete',
    category: 'after',
  },
  {
    src: '/images/commercial-interior-painting-office-hallway.webp',
    alt: 'Commercial retail renovation office hallway Jacksonville FL',
    title: 'After: Office Hallway',
    category: 'after',
  },
  {
    src: '/images/commercial-painting-jacksonville-retail.webp',
    alt: 'Commercial retail renovation complete Jacksonville FL',
    title: 'After: Retail Location Complete',
    category: 'after',
  },
  {
    src: '/images/commercial-painting-company-jacksonville.webp',
    alt: 'Commercial retail renovation project Jacksonville FL',
    title: 'After: Project Showcase',
    category: 'after',
  },
  {
    src: '/images/commercial-painting-contractor-florida.webp',
    alt: 'Commercial retail renovation workmanship Jacksonville FL',
    title: 'After: Professional Workmanship',
    category: 'after',
  },
  {
    src: '/images/commercial-painting-services-preparation.webp',
    alt: 'Commercial retail renovation surface preparation Jacksonville FL',
    title: 'After: Surface Preparation Complete',
    category: 'after',
  },
  {
    src: '/images/commercial-painting-near-me-jacksonville.webp',
    alt: 'Commercial retail renovation project Jacksonville FL',
    title: 'After: Jacksonville Project',
    category: 'after',
  },
  {
    src: '/images/commercial-painting-project-retail-interior.webp',
    alt: 'Commercial retail renovation interior design Jacksonville FL',
    title: 'After: Retail Interior Design',
    category: 'after',
  },
];

export default function CommercialRetailRenovation() {
  return (
    <>
      <JsonLd
        data={generateProjectSchema({
          projectName: 'Commercial Retail Renovation Project — Jacksonville, FL',
          description: 'Before-and-after photos of a commercial retail renovation in Jacksonville, FL by Paint-Techs LLC. Full interior repaint of a retail space with brand-color matching and after-hours scheduling.',
          url: `${BUSINESS_INFO.website}/commercial-retail-renovation`,
          serviceName: 'Commercial Painting',
          serviceSlug: 'commercial-painting',
          locationName: 'Jacksonville, FL',
          images: projectImages.map((img) => ({ src: img.src, alt: img.alt })),
        })}
      />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'Commercial Painting', url: `${BUSINESS_INFO.website}/commercial-painting` },
          { name: 'Commercial Retail Renovation', url: `${BUSINESS_INFO.website}/commercial-retail-renovation` },
        ])}
      />

      <PageHero
        longTitle
        title="Commercial Retail Renovation in Jacksonville, FL"
        description="Complete commercial space transformation featuring retail store renovation with modern color schemes, professional prep work, and durable commercial-grade finishes."
        image={{
          src: '/images/commercial-painting-services-retail-space.webp',
          alt: 'Commercial retail renovation completed Jacksonville FL',
        }}
      >
        <QuoteFormButton variant="primary" size="lg" title="Request a free painting quote" promoTag="project-hero-commercial-retail-renovation">
          Get Free Quote
        </QuoteFormButton>
        <PhoneLink location="hero" className="btn btn-outline-light btn-lg" target="_blank" rel="noopener noreferrer">
          Call {BUSINESS_INFO.phone}
        </PhoneLink>
      </PageHero>

      {/* Project photos */}
      <section className="section bg-white">
        <Container>
          <ProjectGallery images={projectImages} gridClassName="grid-cols-1 sm:grid-cols-3" />
        </Container>
      </section>

      {/* Project write-up */}
      <section className="section bg-primer">
        <Container>
          <h2>Project Overview</h2>
          <div className="mt-8 grid lg:grid-cols-2 gap-x-16 gap-y-12">
            <div className="space-y-5 max-w-[70ch]">
              <p>
                This comprehensive commercial painting project in Jacksonville showcases Paint-Techs LLC expertise
                in transforming retail and business spaces. Our team completed a full-scale renovation of this
                commercial property, including extensive demolition work, surface preparation, and application
                of durable commercial-grade finishes.
              </p>
              <p>
                The project featured dramatic before-and-after transformations, including the conversion of
                dated orange walls to modern accent features, professional office hallway painting, and
                complete retail space renovations with sophisticated dark accent walls that create a
                contemporary shopping experience.
              </p>
            </div>
            <div>
              <h3>Scope of Work</h3>
              <ul className="list-square mt-5 grid sm:grid-cols-2 gap-x-10 gap-y-3">
                <li>Complete space demolition &amp; prep</li>
                <li>Drywall repair &amp; finishing</li>
                <li>Commercial-grade primer application</li>
                <li>Multi-room color coordination</li>
                <li>Accent wall creation</li>
                <li>Office hallway painting</li>
                <li>Retail floor-to-ceiling coverage</li>
                <li>Trim &amp; detail work</li>
                <li>High-traffic durability coatings</li>
                <li>Final walkthrough &amp; touch-ups</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="section bg-white">
        <Container>
          <h2 className="max-w-[24ch]">Why Choose Paint-Techs for Commercial Projects?</h2>
          <div className="mt-8 grid lg:grid-cols-2 gap-x-16 gap-y-12">
            <div className="space-y-5 max-w-[70ch]">
              <p>
                Commercial spaces require specialized attention to minimize business disruption while delivering
                exceptional results. Paint-Techs LLC offers flexible scheduling including nights and weekends,
                uses fast-drying commercial-grade paints, and maintains strict timelines to keep your business
                operational.
              </p>
              <p>
                We understand that your commercial space represents your brand. Our team works closely with
                business owners to select colors and finishes that align with brand identity while providing
                the durability needed for high-traffic environments.
              </p>
            </div>
            <div>
              <h3>Commercial Painting Benefits</h3>
              <ul className="list-square mt-5 grid  gap-x-10 gap-y-3">
                <li>Flexible night &amp; weekend scheduling</li>
                <li>Minimal business disruption</li>
                <li>Commercial-grade durability</li>
                <li>Fully licensed &amp; insured</li>
              </ul>
            </div>
          </div>

          <h3 className="mt-16">Commercial Painting Service Areas</h3>
          <p className="mt-4 max-w-[70ch]">
            Paint-Techs LLC provides professional commercial painting services for businesses throughout
            Northeast Florida, including offices, retail stores, restaurants, and industrial facilities in:
            Jacksonville, Nocatee, Ponte Vedra Beach, Jacksonville Beach, St. Augustine, Orange Park, Fleming Island, Mandarin.
          </p>

          <p className="mt-10 max-w-[70ch] text-ink-soft">
            Need professional painting for your business? Get a free, no-obligation quote today:{' '}
            <WhatsAppLink
              location="body"
              message="Hi! I'm interested in commercial painting services for my business in Jacksonville. I saw your retail project and would like a free quote."
              className="link"
            >
              WhatsApp Us Now
            </WhatsAppLink>{' '}
            or call us directly at{' '}
            <PhoneLink location="body" className="link" />
            .
          </p>
          <h3 className="mt-16">Related Services</h3>
          <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
            <li>
              <Link href="/commercial-painting" className="link">
                Commercial Painting Services
              </Link>
            </li>
            <li>
              <Link href="/interior-painting" className="link">
                Interior Painting
              </Link>
            </li>
            <li>
              <Link href="/exterior-painting" className="link">
                Exterior Painting
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="link">
                View More Projects
              </Link>
            </li>
          </ul>
        </Container>
      </section>

      <WhatsAppCTA />
    </>
  );
}

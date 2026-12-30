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
import RelatedArticles from '@/components/sections/RelatedArticles';

const projectImages = [
  {
    src: '/images/cabinet-painting-before-after-nocatee-before-after.webp',
    alt: 'Kitchen cabinet before and after transformation Nocatee FL',
    title: 'After: Kitchen Cabinet Transformation',
    category: 'after',
  },
  {
    src: '/images/cabinet-painting-before-after-ponte-vedra-beach-fl-before-after.webp',
    alt: 'Cabinet refinishing completed Nocatee FL',
    title: 'After: Cabinet Refinishing Complete',
    category: 'after',
  },
];

export default function CabinetRefinishingNocatee() {
  return (
    <>
      <JsonLd
        data={generateProjectSchema({
          projectName: 'Kitchen Cabinet Refinishing Project — Nocatee, FL',
          description: 'Before-and-after photos of a kitchen cabinet refinishing project in Nocatee, FL by Paint-Techs LLC. Factory-smooth HVLP spray finish over solid wood cabinetry.',
          url: `${BUSINESS_INFO.website}/cabinet-refinishing-nocatee`,
          serviceName: 'Cabinet Painting',
          serviceSlug: 'cabinet-painting',
          locationName: 'Nocatee, FL',
          images: projectImages.map((img) => ({ src: img.src, alt: img.alt })),
        })}
      />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'Cabinet Painting', url: `${BUSINESS_INFO.website}/cabinet-painting` },
          { name: 'Cabinet Refinishing Nocatee', url: `${BUSINESS_INFO.website}/cabinet-refinishing-nocatee` },
        ])}
      />

      <PageHero
        longTitle
        title="Kitchen Cabinet Refinishing in Nocatee, FL"
        description="Complete kitchen cabinet transformation delivering a factory-smooth finish at a fraction of replacement cost."
      >
        <QuoteFormButton variant="primary" size="lg" title="Request a free painting quote" promoTag="project-hero-cabinet-refinishing-nocatee">
          Get Free Quote
        </QuoteFormButton>
        <PhoneLink location="hero" className="btn btn-outline-light btn-lg" target="_blank" rel="noopener noreferrer">
          Call {BUSINESS_INFO.phone}
        </PhoneLink>
      </PageHero>

      {/* Project photos */}
      <section className="section bg-white">
        <Container>
          <ProjectGallery
            images={projectImages}
            gridClassName="grid-cols-1 sm:grid-cols-2"
            aspect="square"
            fit="contain"
            sizes="(min-width: 640px) 50vw, 100vw"
          />
        </Container>
      </section>

      {/* Project write-up */}
      <section className="section bg-primer">
        <Container>
          <h2>Project Overview</h2>
          <div className="mt-8 grid lg:grid-cols-2 gap-x-16 gap-y-12">
            <div className="space-y-5 max-w-[70ch]">
              <p>
                This cabinet refinishing project in Nocatee showcases our expertise in transforming outdated kitchen cabinets
                into stunning focal points. Working with the homeowner, we delivered a factory-quality finish that completely
                revitalized their kitchen at 50-70% less than cabinet replacement cost.
              </p>
              <p>
                Our meticulous process included thorough TSP cleaning, professional deglossing, precision sanding,
                and application of specialized bonding primer. The final finish was applied using professional HVLP
                spray equipment, ensuring a smooth, durable coating that will resist chips and scratches for years to come.
              </p>
              <h3 className="pt-6">Results</h3>
              <p>
                The homeowner received a complete kitchen transformation with a smooth, factory-like finish.
                The project was completed within 4 days with minimal disruption. The new finish is designed
                to withstand daily use, moisture, and cleaning for 10+ years with proper care.
              </p>
            </div>
            <div>
              <h3>Services Provided</h3>
              <ul className="list-square mt-5 grid sm:grid-cols-2 gap-x-10 gap-y-3">
                <li>Complete cabinet door removal &amp; labeling</li>
                <li>TSP cleaning &amp; deglossing</li>
                <li>Professional sanding &amp; prep</li>
                <li>Bonding primer application</li>
                <li>HVLP spray finishing</li>
                <li>Hardware replacement</li>
                <li>Precise reinstallation</li>
                <li>Final inspection &amp; touch-ups</li>
              </ul>

              <h3 className="mt-12">Project Highlights</h3>
              <ul className="list-square mt-5 grid gap-y-3">
                <li>Location: Nocatee, FL</li>
                <li>Residential Kitchen</li>
                <li>Savings vs Replacement: 50-70%</li>
                <li>Completion Time: 4 Days</li>
                <li>Finish Durability: 10+ Years</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="section bg-white">
        <Container>
          <h2>About Nocatee</h2>
          <p className="lead mt-4">
            Nocatee is a master-planned community in Ponte Vedra, Florida, known for its beautiful homes and
            family-friendly amenities. Paint-Techs LLC is proud to serve Nocatee homeowners with professional
            cabinet painting and refinishing services.
          </p>
          <p className="mt-6 max-w-[70ch]">
            <strong>We Also Serve:</strong> Ponte Vedra Beach, Jacksonville, Jacksonville Beach, St. Augustine, Atlantic Beach, St. Johns.
          </p>

          <p className="mt-10 max-w-[70ch] text-ink-soft">
            Ready to transform your kitchen cabinets? Get a free, no-obligation quote today:{' '}
            <WhatsAppLink
              location="body"
              message="Hi! I'm interested in cabinet painting services. I saw your Nocatee project and would like a free quote."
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
              <Link href="/cabinet-painting" className="link">
                Cabinet Painting Services
              </Link>
            </li>
            <li>
              <Link href="/interior-painting" className="link">
                Interior Painting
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

      <RelatedArticles
        slugs={['best-white-cabinet-paint-colors', 'cabinet-painting-vs-replacement-cost-comparison', 'how-to-choose-paint-colors-for-your-home']}
        subtitle="Cabinet painting tips and cost guides for Nocatee homeowners."
      />

      <WhatsAppCTA />
    </>
  );
}

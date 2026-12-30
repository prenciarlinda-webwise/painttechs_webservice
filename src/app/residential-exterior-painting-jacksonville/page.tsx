import Link from 'next/link';
import { BUSINESS_INFO } from '@/lib/constants';
import { Container, PageHero, FaqList } from '@/components/ui';
import PhoneLink from '@/components/tracking/PhoneLink';
import WhatsAppLink from '@/components/tracking/WhatsAppLink';
import QuoteFormButton from '@/components/features/QuoteFormButton';
import WhatsAppCTA from '@/components/features/WhatsAppCTA';
import ProjectGallery from '@/components/pages/ProjectGallery';
import JsonLd from '@/components/seo/JsonLd';
import { generateProjectSchema, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/schema';
import RelatedArticles from '@/components/sections/RelatedArticles';

const residentialExteriorFAQs = [
  {
    question: 'How much does residential exterior painting cost in Jacksonville?',
    answer: 'Residential exterior painting in Jacksonville typically costs $4,000-15,000 depending on the home\'s size, number of stories, prep depth, and any wood-rot repair needed. A single-story 2,000 sq ft home usually runs $4,000-6,000, while a two-story 3,000 sq ft home with detailed trim runs $9,000-15,000. Every Paint-Techs LLC estimate is free, on-site, and itemized.',
  },
  {
    question: 'How long does a residential exterior painting project take?',
    answer: 'Most residential exterior painting projects in Jacksonville take 3-7 days depending on home size and prep needs. This includes power washing and drying time, scraping and sanding, caulking, primer where needed, and two coats of exterior paint. Wood-rot repair or extensive prep can add 1-2 days.',
  },
  {
    question: 'What is included in a Paint-Techs residential exterior painting project?',
    answer: 'Every project includes power washing, scraping and sanding of failing paint, caulking gaps and cracks, wood-rot repair where needed, primer on bare or repaired areas, and two coats of premium UV-resistant exterior paint on siding, trim, fascia, and soffits, backed by a 5-year workmanship warranty.',
  },
  {
    question: 'Are there residential painters near me in Jacksonville?',
    answer: `Yes — Paint-Techs LLC is a Jacksonville-based residential painting company, not a national franchise, so the same local crew that quotes your home also does the work. If you're comparing residential painting near me, we're licensed and insured, rated 5.0 stars across ${BUSINESS_INFO.aggregateRating.reviewCount} verified Google reviews, with free on-site estimates daily until 10 PM.`,
  },
];

const projectImages = [
  {
    src: '/images/residential-painting.webp',
    alt: 'Residential exterior painting project completed Jacksonville FL',
    title: 'After: Exterior Painting Complete',
    category: 'after',
  },
  {
    src: '/images/painting-project-nocatee-fl-1.webp',
    alt: 'Residential exterior painting front view Jacksonville FL',
    title: 'After: Front Exterior View',
    category: 'after',
  },
  {
    src: '/images/painting-project-ponte-vedra-beach-fl-2.webp',
    alt: 'Residential exterior siding and trim detail Jacksonville FL',
    title: 'After: Siding & Trim Detail',
    category: 'after',
  },
  {
    src: '/images/painting-project-st-augustine-fl-3.webp',
    alt: 'Exterior house painting completed Jacksonville FL',
    title: 'After: Exterior House Painting',
    category: 'after',
  },
  {
    src: '/images/painting-project-jacksonville-beach-fl-4.webp',
    alt: 'Exterior painting surface preparation Jacksonville FL',
    title: 'After: Surface Preparation',
    category: 'after',
  },
  {
    src: '/images/painting-project-atlantic-beach-fl-5.webp',
    alt: 'Residential exterior paint application Jacksonville FL',
    title: 'After: Paint Application',
    category: 'after',
  },
  {
    src: '/images/painting-project-orange-park-fl-6.webp',
    alt: 'Exterior trim and fascia painting Jacksonville FL',
    title: 'After: Trim & Fascia Work',
    category: 'after',
  },
  {
    src: '/images/painting-project-middleburg-fl-17.webp',
    alt: 'Complete residential exterior transformation Jacksonville FL',
    title: 'After: Final Transformation',
    category: 'after',
  },
];

export default function ResidentialExteriorPaintingProject() {
  return (
    <>
      <JsonLd
        data={generateProjectSchema({
          projectName: 'Residential Exterior Painting Project — Jacksonville, FL',
          description: 'Before-and-after photos of a residential exterior painting project in Jacksonville, FL by Paint-Techs LLC. Full power wash, surface prep, and two coats of UV-resistant Sherwin-Williams exterior.',
          url: `${BUSINESS_INFO.website}/residential-exterior-painting-jacksonville`,
          serviceName: 'Exterior Painting',
          serviceSlug: 'exterior-painting',
          locationName: 'Jacksonville, FL',
          images: projectImages.map((img) => ({ src: img.src, alt: img.alt })),
        })}
      />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'Exterior Painting', url: `${BUSINESS_INFO.website}/exterior-painting` },
          { name: 'Residential Exterior Painting Jacksonville', url: `${BUSINESS_INFO.website}/residential-exterior-painting-jacksonville` },
        ])}
      />
      <JsonLd data={generateFAQSchema(residentialExteriorFAQs)} />

      <PageHero
        longTitle
        title="Residential Exterior Painting in Jacksonville, FL"
        description="Complete home exterior transformation featuring premium weather-resistant coatings, meticulous prep work, and professional application for lasting curb appeal."
        image={{
          src: '/images/residential-painting.webp',
          alt: 'Residential exterior painting project completed Jacksonville FL',
        }}
      >
        <QuoteFormButton variant="primary" size="lg" title="Request a free painting quote" promoTag="project-hero-residential-exterior-painting-jacksonville">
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
            gridClassName="grid-cols-2 lg:grid-cols-4"
            sizes="(min-width: 1024px) 25vw, 50vw"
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
                This comprehensive residential exterior painting project in Jacksonville showcases Paint-Techs LLC&apos;s expertise
                in transforming home exteriors. Our team delivered a complete exterior makeover that not only enhanced
                curb appeal but also provides long-lasting protection against Florida&apos;s challenging weather conditions.
              </p>
              <p>
                The project included thorough power washing, scraping and sanding of all surfaces, caulking
                of gaps and cracks, and application of premium UV-resistant exterior coatings. Special attention
                was paid to trim, fascia, soffits, and all architectural details to ensure a flawless finish.
              </p>
              <h3 className="pt-6">Premium Materials Used</h3>
              <p>
                We used only premium Florida-formulated exterior paints from Sherwin-Williams, specifically
                chosen for their UV resistance, mold and mildew inhibitors, and durability in humid conditions.
                The coating is designed to expand and contract with temperature changes while maintaining
                a beautiful finish for 7-10 years.
              </p>
              <h3 className="pt-6">Results</h3>
              <p>
                The homeowner received a stunning exterior transformation that dramatically improved their
                home&apos;s curb appeal and property value. The new paint job provides excellent protection
                against Florida&apos;s intense sun, humidity, and seasonal storms.
              </p>
            </div>
            <div>
              <h3>Scope of Work</h3>
              <ul className="list-square mt-5 grid sm:grid-cols-2 gap-x-10 gap-y-3">
                <li>Complete power washing</li>
                <li>Scraping &amp; sanding prep</li>
                <li>Caulking gaps &amp; cracks</li>
                <li>Wood rot repair</li>
                <li>Primer application</li>
                <li>Two coats exterior paint</li>
                <li>Trim &amp; fascia painting</li>
                <li>Soffit refinishing</li>
                <li>Front door painting</li>
                <li>Final inspection &amp; touch-ups</li>
              </ul>

              <h3 className="mt-12">Project Highlights</h3>
              <ul className="list-square mt-5 grid sm:grid-cols-2 gap-x-10 gap-y-3">
                <li>Location: Jacksonville, FL</li>
                <li>Single-Family Home</li>
                <li>Project Type: Exterior</li>
                <li>Paint Durability: 7-10 Years</li>
                <li>UV Protection: Premium</li>
                <li>Warranty: 5 Years</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="section bg-white">
        <Container>
          <h2 className="max-w-[24ch]">What residential exterior painting costs in Jacksonville</h2>
          <p className="mt-6 text-lg max-w-[70ch]">
            Projects like this typically run $4,000-15,000 in Jacksonville depending on home size, stories, and prep depth. A single-story 2,000 sq ft home usually falls in the $4,000-6,000 range; a two-story 3,000 sq ft home with detailed trim and wood-rot repair runs $9,000-15,000. Every Paint-Techs LLC estimate is free, on-site, and itemized so you know exactly what is included before work starts.
          </p>

          <h3 className="mt-16">Exterior Painting Service Areas</h3>
          <p className="mt-4 max-w-[70ch]">
            Paint-Techs LLC provides professional residential exterior painting services throughout
            Northeast Florida. We understand the unique challenges Florida homes face and use
            products specifically designed for our climate.
          </p>
          <p className="mt-4 max-w-[70ch]">
            Jacksonville, Nocatee, Ponte Vedra Beach, St. Augustine, Jacksonville Beach, Atlantic Beach, Orange Park, Middleburg, Fleming Island.
          </p>

          <p className="mt-10 max-w-[70ch] text-ink-soft">
            Ready to transform your home&apos;s exterior? Get a free, no-obligation quote today:{' '}
            <WhatsAppLink
              location="body"
              message="Hi! I'm interested in exterior painting services. I saw your residential project and would like a free quote for my home."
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
              <Link href="/exterior-painting" className="link">
                Exterior Painting Services
              </Link>
            </li>
            <li>
              <Link href="/interior-painting" className="link">
                Interior Painting
              </Link>
            </li>
            <li>
              <Link href="/cabinet-refinishing-nocatee" className="link">
                Cabinet Refinishing Project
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

      <section className="section bg-primer">
        <Container>
          <h2>Residential exterior painting FAQs</h2>
          <p className="lead mt-4">Common questions from Jacksonville homeowners before starting an exterior project.</p>
          <FaqList faqs={residentialExteriorFAQs} className="mt-10 max-w-[860px]" />
        </Container>
      </section>

      <RelatedArticles
        slugs={['best-exterior-paint-humid-climate', 'how-to-paint-hardie-board-siding', 'benefits-of-professional-exterior-painting']}
        subtitle="Exterior painting tips and cost guides for Jacksonville homeowners."
      />

      <WhatsAppCTA />
    </>
  );
}

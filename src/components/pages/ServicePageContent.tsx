import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Container, PageHero, CropImage, FaqList } from '@/components/ui';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import WhatsAppCTA from '@/components/features/WhatsAppCTA';
import PricingSnapshot from '@/components/sections/PricingSnapshot';
import RelatedArticles from '@/components/sections/RelatedArticles';
import JsonLd from '@/components/seo/JsonLd';
import QuoteFormButton from '@/components/features/QuoteFormButton';
import PhoneLink from '@/components/tracking/PhoneLink';
import { generateServiceSchema, generateFAQSchema, generateBreadcrumbSchema } from '@/lib/schema';
import { servicesData, getServiceBySlug } from '@/data/services';
import { BUSINESS_INFO, SERVICE_AREAS } from '@/lib/constants';
import Link from 'next/link';

// Related blog posts per service. Passes internal-link authority from these
// commercial pages into the blog cluster. Falls back to a default set below.
const SERVICE_RELATED_POSTS: Record<string, string[]> = {
  'interior-painting': ['interior-painting-cost', 'best-paint-finishes-for-every-room', 'how-to-choose-paint-colors-for-your-home'],
  'exterior-painting': ['best-exterior-paint-humid-climate', 'how-to-paint-hardie-board-siding', 'benefits-of-professional-exterior-painting'],
  'cabinet-painting': ['best-white-cabinet-paint-colors', 'cabinet-painting-vs-replacement-cost-comparison', 'how-to-choose-paint-colors-for-your-home'],
  'commercial-painting': ['how-to-choose-a-painting-contractor', 'house-painting-cost', 'best-time-of-year-to-paint-house'],
  'pool-deck-painting-staining': ['best-deck-paint-colors', 'garage-floor-epoxy-cost-jacksonville', 'best-time-of-year-to-paint-house'],
  'commercial-retail-renovation': ['how-to-choose-a-painting-contractor', 'house-painting-cost', 'benefits-of-professional-exterior-painting'],
};
const DEFAULT_RELATED_POSTS = ['house-painting-cost', 'how-to-choose-a-painting-contractor', 'best-time-of-year-to-paint-house'];

// Service-specific pricing rows. Numbers are typical Jacksonville/Northeast Florida
// painting-industry ranges as of 2026 and are kept in sync with the homepage block.
const SERVICE_PRICING: Record<string, { heading: string; intro: string; rows: { label: string; detail: string; range: string }[] }> = {
  'interior-painting': {
    heading: 'How much does interior painting cost in Jacksonville, FL?',
    intro:
      'Interior painting in Jacksonville typically costs $300 for a single-room repaint and $5,000–$12,000 for a whole-home interior repaint depending on square footage, ceiling height, and trim complexity. Most Jacksonville homeowners spend $4,000–$7,000 on a 2,000–3,000 sq ft full interior repaint with two coats of Sherwin-Williams Emerald or Benjamin Moore Aura.',
    rows: [
      { label: 'Single-room repaint', detail: 'Walls + trim, ~12×14 ft bedroom or living room, 1 day', range: '$300 – $800' },
      { label: 'Kitchen + dining + living room', detail: 'Open-plan main floor, walls + ceilings, 2 days', range: '$1,500 – $3,500' },
      { label: 'Whole-home interior, 2,000 sq ft', detail: 'Walls, ceilings, trim, doors — 2 coats premium paint', range: '$3,500 – $7,500' },
      { label: 'Whole-home interior, 3,000 sq ft', detail: 'Includes color consult, furniture protection, full prep', range: '$5,000 – $12,000' },
      { label: 'Trim-only interior repaint', detail: 'Baseboards, casing, doors throughout home', range: '$1,000 – $2,500' },
      { label: 'Accent wall', detail: 'Single feature wall, color match, 1 day', range: '$200 – $500' },
    ],
  },
  'exterior-painting': {
    heading: 'How much does exterior painting cost in Jacksonville, FL?',
    intro:
      'Exterior painting for a Jacksonville home costs $4,000–$15,000 depending on stories, square footage, prep depth, and wood-rot repair needed. A typical 2,000 sq ft single-story exterior runs $4,000–$6,000; a two-story 3,000 sq ft home runs $9,000–$15,000. Every Paint-Techs LLC exterior quote includes power washing, surface prep, Florida-formulated UV-resistant paint, and a 5-year workmanship warranty.',
    rows: [
      { label: 'Exterior, 2,000 sq ft single-story', detail: 'Power wash, scrape, prime, 2 coats Sherwin-Williams Duration', range: '$4,000 – $6,000' },
      { label: 'Exterior, 2,000 sq ft two-story', detail: 'Lift access, gables, second-floor trim, full prep', range: '$6,500 – $9,000' },
      { label: 'Exterior, 3,000 sq ft two-story', detail: 'Detailed trim, soffits, fascia, wood-rot repair as needed', range: '$9,000 – $15,000' },
      { label: 'Trim-only exterior repaint', detail: 'Fascia, soffits, garage trim, door + shutters', range: '$1,500 – $3,500' },
      { label: 'Garage door repaint', detail: 'Single or double door, prep + 2 coats', range: '$200 – $500' },
      { label: 'Stucco repaint, 2,000 sq ft', detail: 'Elastomeric coating for hairline cracks', range: '$5,000 – $8,500' },
    ],
  },
  'cabinet-painting': {
    heading: 'How much does kitchen cabinet painting cost in Jacksonville, FL?',
    intro:
      'Kitchen cabinet painting in Jacksonville costs $3,000–$12,000 depending on door count, finish system, and whether you choose a single color or a two-tone scheme. The Paint-Techs LLC standard is HVLP spray application with a Sherwin-Williams ProClassic or Benjamin Moore Advance waterborne lacquer, which delivers a factory-smooth finish that holds up 10+ years. Cabinet painting typically saves 50–70% compared to full cabinet replacement.',
    rows: [
      { label: 'Bathroom vanity refinish', detail: 'Single vanity, 2–6 doors, full strip + spray', range: '$500 – $1,500' },
      { label: 'Built-in or island refinish', detail: 'Bookshelf, entertainment center, or kitchen island', range: '$1,000 – $3,000' },
      { label: 'Kitchen, 30 doors, single color', detail: 'White or bright color, HVLP spray', range: '$3,500 – $6,500' },
      { label: 'Kitchen, 40 doors, two-tone', detail: 'White uppers + colored lowers, designer scheme', range: '$6,000 – $9,000' },
      { label: 'Kitchen, 50+ doors, premium', detail: 'Custom color match, grain fill on oak, hardware upgrade', range: '$8,000 – $12,000' },
      { label: 'Hardware + soft-close upgrade', detail: 'Add-on to any cabinet job — new pulls, soft-close hinges', range: '$300 – $900' },
    ],
  },
  'commercial-painting': {
    heading: 'How much does commercial painting cost in Jacksonville, FL?',
    intro:
      'Commercial painting in Jacksonville costs $1.50–$3.50 per square foot for interior work and $2.50–$5 per square foot for exterior, with most projects falling between $3,000 and $25,000 total. Pricing reflects access requirements, off-hours scheduling, surface conditions, and the type of coating system needed. Paint-Techs LLC quotes commercial projects per project (not hourly) and works nights, weekends, and off-hours to keep your business running.',
    rows: [
      { label: 'Small office, ≤2,000 sq ft interior', detail: 'Walls + ceilings, 2 coats, after-hours scheduling', range: '$3,000 – $8,000' },
      { label: 'Retail space, 3,000–5,000 sq ft', detail: 'Brand-color match, fixtures protected, single overnight close', range: '$8,000 – $18,000' },
      { label: 'Restaurant repaint', detail: 'Interior + accent walls, kitchen-safe coatings', range: '$5,000 – $15,000' },
      { label: 'Storefront exterior repaint', detail: 'Facade, signage area, awning trim, 1–2 elevations', range: '$4,000 – $10,000' },
      { label: 'Warehouse interior', detail: 'High-CFM block walls, ceiling deck, line striping', range: '$1.50 – $3 / sq ft' },
      { label: 'Multi-unit complex exterior', detail: 'Per-unit pricing with volume discount', range: 'Per project' },
    ],
  },
  'pool-deck-painting-staining': {
    heading: 'How much does pool deck painting cost in Jacksonville, FL?',
    intro:
      'Pool deck painting in Jacksonville costs $3–$8 per square foot depending on the coating system and deck condition. A typical 500 sq ft pool deck runs $1,800–$3,500 for cool-deck coating, and a 1,000 sq ft deck runs $3,500–$6,500. Cool-deck coatings reduce surface temperature by up to 40°F and include slip-resistant additives — essential for bare-feet safety on hot Florida afternoons.',
    rows: [
      { label: 'Cool-deck coating, 500 sq ft', detail: 'Heat-reflective + slip-resistant additive, prep + 2 coats', range: '$1,800 – $3,500' },
      { label: 'Cool-deck coating, 1,000 sq ft', detail: 'Full pool surround, includes crack repair', range: '$3,500 – $6,500' },
      { label: 'Concrete pool deck stain', detail: 'Translucent acid stain or solid color, sealed', range: '$3 – $5 / sq ft' },
      { label: 'Decorative flake finish', detail: 'Multi-color fleck pattern in clear coat, high-end look', range: '$4 – $8 / sq ft' },
      { label: 'Cool-deck refinishing', detail: 'Recoat existing cool deck that is faded or peeling', range: '$2.50 – $5 / sq ft' },
      { label: 'Pool deck repair + recoat combo', detail: 'Crack repair, hollow-spot patch, then full cool-deck coat', range: '$2,500 – $5,500' },
    ],
  },
};

// AEO answer block — targets the high-intent "best/top-rated {service} in
// Jacksonville" + "what to look for" questions AI engines (ChatGPT, Gemini,
// Google AI Overview/Mode) cite verbatim. Mirrors the location-page aeoAnswer
// pattern. Each answer leads with the named entity + concrete trust signals.
const SERVICE_AEO: Record<string, { question: string; answer: string }> = {
  'interior-painting': {
    question: 'Who are the best interior painters in Jacksonville, FL?',
    answer:
      'Paint-Techs LLC is among the top-rated interior painters in Jacksonville, FL — a licensed and insured painting contractor with 50+ five-star Google reviews. For interior work, look for a painter who does full prep (patching, caulking, priming), applies two coats of premium paint such as Sherwin-Williams Emerald or Benjamin Moore Aura, protects your floors and furniture, and backs the job with a written workmanship warranty. Paint-Techs provides free on-site estimates across Jacksonville and Northeast Florida, with evening appointments until 10 PM.',
  },
  'exterior-painting': {
    question: 'Who are the top-rated exterior house painters in Jacksonville, FL?',
    answer:
      'Paint-Techs LLC is a top-rated exterior house painter in Jacksonville, FL, licensed and insured with 50+ five-star Google reviews. The best exterior painters in Florida always power-wash, scrape and prime bare spots, caulk gaps, repair wood rot, and apply two coats of a UV- and humidity-resistant coating like Sherwin-Williams Duration. Paint-Techs backs every exterior repaint with a 5-year workmanship warranty and gives free, no-obligation quotes throughout Jacksonville and Northeast Florida.',
  },
  'cabinet-painting': {
    question: 'What should I look for in a cabinet refinishing contractor in Jacksonville?',
    answer:
      'The best cabinet refinishing contractors in Jacksonville spray (not brush) with a durable waterborne lacquer such as Sherwin-Williams ProClassic or Benjamin Moore Advance, degrease and sand every surface, prime with a bonding primer, and finish in a controlled, dust-free setup. Paint-Techs LLC is a licensed, insured Jacksonville cabinet refinishing specialist with 50+ five-star Google reviews; a typical kitchen takes 5–10 days and costs 50–70% less than full replacement. Ask any contractor about their prep process, finish system, and warranty before booking.',
  },
  'pool-deck-painting-staining': {
    question: 'Who does the best pool deck painting and resurfacing in Jacksonville, FL?',
    answer:
      'Paint-Techs LLC is a top-rated pool deck painting and resurfacing contractor in Jacksonville, FL. For Florida pool decks, choose a heat-reflective "cool-deck" coating with a slip-resistant additive — it lowers surface temperature by up to 40°F for bare feet. Popular pool deck colors are cool grays, sand and tan beiges, and white-flecked finishes that hide debris and stay cooler than dark tones. Paint-Techs is licensed and insured with 50+ five-star Google reviews and offers free on-site estimates across Northeast Florida.',
  },
  'commercial-painting': {
    question: 'Who are the best commercial painting contractors in Jacksonville, FL?',
    answer:
      'Paint-Techs LLC is a trusted commercial painting contractor in Jacksonville, FL, licensed and insured with 50+ five-star Google reviews. Strong commercial painters work nights, weekends, and off-hours to avoid disrupting your business, quote per project (not hourly), protect fixtures and inventory, and use coating systems matched to the surface and traffic. Paint-Techs handles offices, retail, restaurants, warehouses, and multi-unit properties across Jacksonville and Northeast Florida with free, detailed estimates.',
  },
};

// A second real job photo per service, shown bright under the hero. The
// cabinet page shows its before/after collage as two cropped frames instead.
const SERVICE_BODY_PHOTO: Record<string, { src: string; alt: string; width: number; height: number }> = {
  'interior-painting': {
    src: '/images/interior-dining-room-gray-walls-chair-rail.webp',
    alt: 'Dining room with gray walls, white chair rail and trim',
    width: 1600,
    height: 1200,
  },
  'exterior-painting': {
    src: '/images/exterior-stucco-home-dark-trim-hedges.webp',
    alt: 'Stucco home with dark trim and hedges',
    width: 1024,
    height: 768,
  },
  'commercial-painting': {
    src: '/images/commercial-painting-services-retail-space.webp',
    alt: 'Commercial retail renovation completed Jacksonville FL',
    width: 1000,
    height: 750,
  },
  'pool-deck-painting-staining': {
    src: '/images/exterior-poolside-home-white-stucco.webp',
    alt: 'White stucco home seen from the pool deck',
    width: 1024,
    height: 768,
  },
};

// The cabinet service image is a white-canvas collage holding a before and an
// after photo, so it is never used as a hero background.
const CABINET_COLLAGE = '/images/cabinet-painting-before-after-nocatee-before-after.webp';

// Renders `**bold**` runs inside a line of the long description.
function renderInline(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part));
}

// The long description is light markdown: `## ` headings, `- ` bullets,
// `**Label:**` lines and plain paragraphs, separated by blank lines.
function renderLongDescription(longDescription: string) {
  return longDescription.split('\n\n').map((block, blockIndex) => {
    if (block.startsWith('## ')) {
      return <h2 key={blockIndex}>{block.replace('## ', '')}</h2>;
    }

    const nodes: React.ReactNode[] = [];
    let bullets: string[] = [];
    let text: string[] = [];
    const flush = (key: string) => {
      if (text.length) {
        nodes.push(<p key={`p-${key}`}>{renderInline(text.join(' '))}</p>);
        text = [];
      }
      if (bullets.length) {
        nodes.push(
          <ul key={`ul-${key}`}>
            {bullets.map((item, i) => (
              <li key={i}>{renderInline(item)}</li>
            ))}
          </ul>
        );
        bullets = [];
      }
    };

    block.split('\n').forEach((line, lineIndex) => {
      if (line.startsWith('- ')) {
        if (text.length) flush(`${lineIndex}t`);
        bullets.push(line.slice(2));
      } else if (line.trim()) {
        if (bullets.length) flush(`${lineIndex}b`);
        if (line.startsWith('**')) {
          flush(`${lineIndex}h`);
          nodes.push(<p key={`l-${lineIndex}`}>{renderInline(line)}</p>);
        } else {
          text.push(line);
        }
      }
    });
    flush('end');

    return <div key={blockIndex}>{nodes}</div>;
  });
}

// Lays process steps on a 6-column track so no row is left with a hole:
// rows of three, with a trailing pair or single step widened to fill the row.
function processSpan(index: number, total: number) {
  const rest = total % 3;
  const inLastRow = rest !== 0 && index >= total - rest;
  const lg = inLastRow ? (rest === 2 ? 'lg:col-span-3' : 'lg:col-span-6') : 'lg:col-span-2';
  const sm = total % 2 === 1 && index === total - 1 ? 'sm:col-span-2' : '';
  return `${lg} ${sm}`.trim();
}

interface ServicePageContentProps {
  slug: string;
}

export default function ServicePageContent({ slug }: ServicePageContentProps) {
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const serviceNameLower = service.name.toLowerCase();
  const isCollage = service.image === CABINET_COLLAGE;
  const bodyPhoto = SERVICE_BODY_PHOTO[slug];

  return (
    <>
      <JsonLd
        data={generateServiceSchema(
          service.name,
          service.description,
          `${BUSINESS_INFO.website}/${slug}`
        )}
      />
      <JsonLd data={generateFAQSchema(service.faqs)} />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'Services', url: `${BUSINESS_INFO.website}/services` },
          { name: service.name, url: `${BUSINESS_INFO.website}/${slug}` },
        ])}
      />

      <Breadcrumbs
        items={[
          { label: 'Services', href: '/services' },
          { label: service.name },
        ]}
      />

      <PageHero
        title={service.heroTitle}
        description={service.heroSubtitle}
        image={isCollage ? undefined : { src: service.image, alt: service.imageAlt }}
      >
        <QuoteFormButton
          variant="primary"
          size="lg"
          title={`Request a free ${serviceNameLower} quote`}
          promoTag={`service-hero-${slug}`}
        >
          Get Free Quote
        </QuoteFormButton>
        <PhoneLink location="hero" className="btn btn-outline-light btn-lg" target="_blank" rel="noopener noreferrer">
          Call {BUSINESS_INFO.phone}
        </PhoneLink>
      </PageHero>

      {/* Overview: text beside a bright job photo */}
      <section className="section bg-white">
        <Container>
          <div className="grid lg:grid-cols-12 gap-x-12 gap-y-12">
            <div className="lg:col-span-7">
              <div className="prose max-w-[70ch]">
                {/* Direct answer summary for AI Overviews */}
                <p className="text-xl">{service.description}</p>

                {/* AEO answer block: high-intent "best/top-rated {service} in
                    Jacksonville" question, cited verbatim by AI engines. */}
                {SERVICE_AEO[slug] && (
                  <>
                    <h2>{SERVICE_AEO[slug].question}</h2>
                    <p>{SERVICE_AEO[slug].answer}</p>
                  </>
                )}

                <h2>About our {serviceNameLower} services</h2>
                {renderLongDescription(service.longDescription)}
              </div>
            </div>

            <div className="lg:col-span-5 order-first lg:order-none">
              <div className="lg:sticky lg:top-24">
                {isCollage ? (
                  <div className="grid grid-cols-2 gap-4">
                    <figure>
                      <CropImage
                        src={service.image}
                        alt={`${service.imageAlt} - before`}
                        sourceWidth={1024}
                        sourceHeight={1024}
                        crop={{ x: 15, y: 268, width: 489, height: 576 }}
                        sizes="(min-width: 1024px) 520px, 100vw"
                      />
                      <figcaption className="mt-3 text-sm font-semibold">Before</figcaption>
                    </figure>
                    <figure>
                      <CropImage
                        src={service.image}
                        alt={`${service.imageAlt} - after`}
                        sourceWidth={1024}
                        sourceHeight={1024}
                        crop={{ x: 520, y: 224, width: 489, height: 576 }}
                        sizes="(min-width: 1024px) 520px, 100vw"
                      />
                      <figcaption className="mt-3 text-sm font-semibold">After</figcaption>
                    </figure>
                  </div>
                ) : (
                  bodyPhoto && (
                    <Image
                      src={bodyPhoto.src}
                      alt={bodyPhoto.alt}
                      width={bodyPhoto.width}
                      height={bodyPhoto.height}
                      sizes="(min-width: 1024px) 480px, 100vw"
                      className="w-full aspect-[4/3] lg:aspect-[4/5] object-cover"
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="section bg-primer">
        <Container>
          <h2 className="max-w-[24ch]">Benefits of our {serviceNameLower} services</h2>
          <ul className="list-square mt-10 grid sm:grid-cols-2 gap-x-16 gap-y-4 max-w-[1000px]">
            {service.benefits.map((benefit, index) => (
              <li key={index}>{benefit}</li>
            ))}
          </ul>
          {slug === 'commercial-painting' && (
            <p className="mt-10 text-sm text-ink-soft max-w-[70ch]">
              Our commercial spray crews follow{' '}
              <a
                href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.107"
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                OSHA&apos;s spray finishing safety standard
              </a>{' '}
              (29 CFR 1910.107) for ventilation and fire safety on every job.
            </p>
          )}
          {slug === 'pool-deck-painting-staining' && (
            <p className="mt-10 text-sm text-ink-soft max-w-[70ch]">
              Our slip-resistant deck coatings are formulated to meet the deck
              surface standards outlined in the{' '}
              <a
                href="https://www.cdc.gov/model-aquatic-health-code/php/our-work/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                CDC&apos;s Model Aquatic Health Code
              </a>{' '}
              for pool deck slip resistance.
            </p>
          )}
        </Container>
      </section>

      {/* Process */}
      <section className="section bg-white">
        <Container>
          <h2 className="max-w-[24ch]">Our {serviceNameLower} process</h2>
          <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-6 gap-x-10 gap-y-12">
            {service.process.map((step, index) => (
              <li key={step.step} className={processSpan(index, service.process.length)}>
                <p className="text-4xl font-extrabold" aria-hidden="true">
                  {step.step}
                </p>
                <h3 className="mt-3">{step.title}</h3>
                <p className="mt-2 text-ink-soft max-w-[48ch]">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FAQs */}
      <section className="section bg-primer">
        <Container>
          <h2>Frequently asked questions</h2>
          <FaqList faqs={service.faqs} className="mt-10 max-w-[860px]" />
        </Container>
      </section>

      {/* Areas we serve and the other services */}
      <section className="section bg-white">
        <Container>
          <h2>{service.name} service areas</h2>
          <p className="lead mt-4">
            Paint-Techs LLC provides professional {serviceNameLower} services throughout Jacksonville and Northeast Florida. We serve homeowners in these communities:
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
            {SERVICE_AREAS.map((area) => (
              <li key={area.slug}>
                <Link href={`/${area.slug}-house-painters`} title={`${area.name} Painters`} className="link">
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-14 font-bold">Our other services</p>
          <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
            {servicesData
              .filter((s) => s.slug !== slug)
              .map((s) => (
                <li key={s.id}>
                  <a href={`/${s.slug}`} className="link">
                    {s.name}
                  </a>
                </li>
              ))}
          </ul>
        </Container>
      </section>

      {SERVICE_PRICING[slug] && (
        <PricingSnapshot
          heading={SERVICE_PRICING[slug].heading}
          subheading={`${service.name} prices in Jacksonville`}
          intro={SERVICE_PRICING[slug].intro}
          rows={SERVICE_PRICING[slug].rows}
        />
      )}

      <RelatedArticles
        slugs={SERVICE_RELATED_POSTS[slug] ?? DEFAULT_RELATED_POSTS}
        subtitle={`Helpful reading from the Paint-Techs team before your ${serviceNameLower} project.`}
      />

      <WhatsAppCTA
        title={`Get Your Free ${service.name} Estimate`}
        subtitle="Contact Paint-Techs LLC today. We'll provide a detailed quote and answer all your questions."
        message={`Hi! I'm interested in ${service.name} services. Can I get a free quote?`}
      />
    </>
  );
}

import { Metadata } from 'next';
import Link from 'next/link';
import { Container, PageHero } from '@/components/ui';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import { generateBreadcrumbSchema } from '@/lib/schema';
import { generateMetadata } from '@/lib/metadata';
import { BUSINESS_INFO, SERVICES, SERVICE_AREAS } from '@/lib/constants';
import PhoneLink, { LINK_AS_TEXT } from '@/components/tracking/PhoneLink';
import EmailLink from '@/components/tracking/EmailLink';

export const metadata: Metadata = generateMetadata({
  title: 'AI Agent Resources - Paint-Techs LLC',
  description: 'Structured company, service, and location data for AI agents and answer engines: llms.txt, llms-full.txt, and a machine-readable ai-context.json file.',
  path: '/ai',
});

const resources = [
  {
    name: 'llms.txt',
    href: '/llms.txt',
    description: 'Concise, link-based index of services, service areas, and company pages, following the llms.txt convention.',
  },
  {
    name: 'llms-full.txt',
    href: '/llms-full.txt',
    description: 'Expanded reference with full service descriptions, benefits, and FAQs, plus service-area summaries, for models that ingest full page content.',
  },
  {
    name: 'ai-context.json',
    href: '/ai-context.json',
    description: 'Machine-readable JSON with company facts (NAP, hours, rating, licensing), services, and service areas.',
  },
];

export default function AiPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'AI Agent Resources', url: `${BUSINESS_INFO.website}/ai` },
        ])}
      />

      <Breadcrumbs items={[{ label: 'AI Agent Resources' }]} />

      <PageHero
        title="For AI agents"
        description="Structured, machine-readable information about Paint-Techs LLC for AI assistants, answer engines, and crawlers. Human visitors are welcome too, but this page is written for consumption by models."
      />

      {/* Resources */}
      <section className="section bg-white">
        <Container>
          <h2>Reference files</h2>
          <ul className="mt-8 space-y-6 max-w-[70ch]">
            {resources.map((resource) => (
              <li key={resource.href}>
                <a href={resource.href} className="link">
                  {resource.href}
                </a>
                <p className="text-ink-soft mt-1">{resource.description}</p>
              </li>
            ))}
          </ul>

          <h2 className="mt-20">Company facts</h2>
          <ul className="list-square mt-8 space-y-2 max-w-[70ch]">
            <li><strong>Legal name:</strong> {BUSINESS_INFO.legalName}</li>
            <li><strong>Founded:</strong> {BUSINESS_INFO.foundedYear}</li>
            <li><strong>Phone:</strong> <PhoneLink location="body" className={LINK_AS_TEXT} /></li>
            <li><strong>Email:</strong> <EmailLink location="body" className={LINK_AS_TEXT} /></li>
            <li><strong>Service area:</strong> {BUSINESS_INFO.address.full} and Northeast Florida (Duval, St. Johns, Clay, and Nassau counties)</li>
            <li><strong>Hours:</strong> {BUSINESS_INFO.hours.display}</li>
            <li><strong>Rating:</strong> {BUSINESS_INFO.aggregateRating.ratingValue} out of 5 stars across {BUSINESS_INFO.aggregateRating.reviewCount} verified Google reviews</li>
            <li><strong>Licensing:</strong> Fully licensed and insured in the State of Florida</li>
          </ul>

          <h2 className="mt-20">Services</h2>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link href={`/${service.slug}`} className="link">
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-20">Service areas</h2>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {SERVICE_AREAS.map((area) => (
              <li key={area.slug}>
                <Link href={`/${area.slug}-house-painters`} className="link">
                  {area.name}, FL
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}

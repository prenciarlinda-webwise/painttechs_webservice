import { Metadata } from 'next';
import Link from 'next/link';
import { Container, Button, PageHero } from '@/components/ui';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import { generateBreadcrumbSchema } from '@/lib/schema';
import { generateMetadata } from '@/lib/metadata';
import { locationsData } from '@/data/locations';
import { SERVICES, BUSINESS_INFO } from '@/lib/constants';
import PhoneLink from '@/components/tracking/PhoneLink';

export const metadata: Metadata = generateMetadata({
  title: 'Sitemap - Paint-Techs LLC',
  description: 'Browse all pages on the Paint-Techs LLC website. Find information about our painting services, service areas, gallery, and more.',
  path: '/sitemap-page',
});

const mainPages = [
  { name: 'Home', href: '/', description: 'Welcome to Paint-Techs LLC' },
  { name: 'About Us', href: '/about', description: 'Learn about our company and team' },
  { name: 'Services', href: '/services', description: 'View all our painting services' },
  { name: 'Gallery', href: '/gallery', description: 'See our completed projects' },
  { name: 'Areas We Serve', href: '/areas-we-serve', description: 'Find painters in your area' },
  { name: 'Reviews', href: '/reviews', description: 'Read customer testimonials' },
  { name: 'Blog', href: '/blog', description: 'Painting tips and inspiration' },
  { name: 'FAQ', href: '/faq', description: 'Frequently asked questions' },
  { name: 'Contact', href: '/contact', description: 'Get in touch with us' },
];

export default function SitemapPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'Sitemap', url: `${BUSINESS_INFO.website}/sitemap-page` },
        ])}
      />

      <Breadcrumbs items={[{ label: 'Sitemap' }]} />

      <PageHero
        title="Site Map"
        description="Navigate our website easily. Find all pages, services, and locations."
      />

      {/* Sitemap Content */}
      <section className="section bg-white">
        <Container>
          <div className="grid md:grid-cols-3 gap-x-8 gap-y-14">
            {/* Main Pages */}
            <div>
              <h2>Main Pages</h2>
              <ul className="mt-6 space-y-4">
                {mainPages.map((page) => (
                  <li key={page.href}>
                    <Link href={page.href} className="link">
                      {page.name}
                    </Link>
                    <p className="text-sm text-ink-soft mt-0.5">{page.description}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h2>Our Services</h2>
              <ul className="mt-6 space-y-4">
                <li>
                  <Link href="/services" className="link">
                    All Services
                  </Link>
                  <p className="text-sm text-ink-soft mt-0.5">Overview of all painting services</p>
                </li>
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link href={`/${service.slug}`} className="link">
                      {service.name}
                    </Link>
                    <p className="text-sm text-ink-soft mt-0.5">{service.shortDescription}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Service Areas */}
            <div>
              <h2>Service Areas</h2>
              <ul className="mt-6 space-y-4">
                <li>
                  <Link href="/areas-we-serve" className="link">
                    All Service Areas
                  </Link>
                  <p className="text-sm text-ink-soft mt-0.5">View all locations we serve</p>
                </li>
                {locationsData.map((location) => (
                  <li key={location.slug}>
                    <Link href={`/${location.slug}-house-painters`} className="link">
                      {location.name} Painters
                    </Link>
                    <p className="text-sm text-ink-soft mt-0.5">{location.county}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Quick Links */}
      <section className="section bg-primer">
        <Container>
          <h2>Quick Links</h2>
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
            <Button href="/contact" variant="primary">
              Contact Us
            </Button>
            <Button href="/gallery" variant="outline">
              View Gallery
            </Button>
            <PhoneLink location="body" className="btn btn-outline">
              Call {BUSINESS_INFO.phone}
            </PhoneLink>
          </div>
          <p className="mt-10 text-ink-soft">
            Looking for the XML sitemap for search engines?{' '}
            <a href="/sitemap.xml" className="link">
              View sitemap.xml
            </a>
          </p>
        </Container>
      </section>
    </>
  );
}

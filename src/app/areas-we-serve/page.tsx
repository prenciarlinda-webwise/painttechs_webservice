import { Metadata } from 'next';
import Link from 'next/link';
import { Container, SectionHeading, PageHero } from '@/components/ui';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import WhatsAppCTA from '@/components/features/WhatsAppCTA';
import JsonLd from '@/components/seo/JsonLd';
import { generateMetadata } from '@/lib/metadata';
import { generateServiceAreasSchema, generateBreadcrumbSchema } from '@/lib/schema';
import { locationsData } from '@/data/locations';
import { BUSINESS_INFO } from '@/lib/constants';

export const metadata: Metadata = generateMetadata({
  title: 'Service Areas - Painters in Jacksonville & Northeast Florida',
  description: 'Paint-Techs LLC serves Jacksonville, Nocatee, Ponte Vedra Beach, St. Augustine, and all of Northeast Florida. Professional painting services near you. Free estimates!',
  path: '/areas-we-serve',
});

export default function AreasPage() {
  // Group locations by county
  const locationsByCounty = locationsData.reduce((acc, location) => {
    if (!acc[location.county]) {
      acc[location.county] = [];
    }
    acc[location.county].push(location);
    return acc;
  }, {} as Record<string, typeof locationsData>);

  const counties = Object.keys(locationsByCounty);

  return (
    <>
      <JsonLd data={generateServiceAreasSchema()} />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'Service Areas', url: `${BUSINESS_INFO.website}/areas-we-serve` },
        ])}
      />
      <Breadcrumbs items={[{ label: 'Service Areas' }]} />

      <PageHero
        title="Serving Jacksonville & Northeast Florida"
        description={
          <p>
            Paint-Techs LLC proudly provides professional painting services to homeowners and businesses throughout the greater Jacksonville area and surrounding communities.
          </p>
        }
      />

      {/* All service areas, grouped by county */}
      <section className="section bg-white">
        <Container>
          <SectionHeading
            title="Our Service Areas"
            subtitle="Professional painting services throughout Northeast Florida. Click on any location to learn more."
          />

          <div className="space-y-14">
            {counties.map((county) => (
              <div key={county}>
                <h3>{county}</h3>
                <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-6 gap-x-10 gap-y-8">
                  {locationsByCounty[county].map((location) => (
                    <li
                      key={location.slug}
                      className={locationsByCounty[county].length % 3 === 0 ? 'lg:col-span-2' : 'lg:col-span-3'}
                    >
                      <Link href={`/${location.slug}-house-painters`} className="link text-lg">
                        {location.name} painters
                      </Link>
                      <p className="mt-2 text-ink-soft">{location.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-14 max-w-[60ch] text-lg">
            Don&apos;t see your area? We may still be able to help.{' '}
            <Link href="/contact" className="link">
              Contact us
            </Link>{' '}
            to discuss your location and project needs.
          </p>
        </Container>
      </section>

      {/* Map — below the locations list per client direction (locations first, map after) */}
      <section className="section bg-primer">
        <Container>
          <iframe
            src="https://maps.google.com/maps?q=Paint-Techs+LLC+Painting+Company+Jacksonville+FL&z=11&output=embed"
            width="100%"
            height="440"
            className="block w-full"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Paint-Techs LLC service area map"
          ></iframe>

          <div className="mt-14 grid md:grid-cols-3 gap-x-10 gap-y-10">
            <div>
              <h3>Quick Response</h3>
              <p className="mt-3 text-ink-soft">
                Same-day or next-day estimates available for most service areas.
              </p>
            </div>
            <div>
              <h3>Local Expertise</h3>
              <p className="mt-3 text-ink-soft">
                We understand local architectural styles, HOA requirements, and climate needs.
              </p>
            </div>
            <div>
              <h3>Full Service</h3>
              <p className="mt-3 text-ink-soft">
                Interior, exterior, cabinet, and commercial painting throughout our service area.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <WhatsAppCTA />
    </>
  );
}

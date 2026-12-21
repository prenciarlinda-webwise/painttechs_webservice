import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Container, Button, PageHero } from '@/components/ui';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import WhatsAppCTA from '@/components/features/WhatsAppCTA';
import JsonLd from '@/components/seo/JsonLd';
import { generateMetadata } from '@/lib/metadata';
import { generateAboutPageSchema, generateBreadcrumbSchema } from '@/lib/schema';
import { BUSINESS_INFO } from '@/lib/constants';

export const metadata: Metadata = generateMetadata({
  title: 'About Paint-Techs LLC - Jacksonville Painting Contractor',
  description: 'Learn about Paint-Techs LLC, Jacksonville\'s trusted painting contractor. Our experienced team delivers quality interior, exterior, and cabinet painting services throughout Northeast Florida.',
  path: '/about',
});

const values = [
  {
    title: 'Quality First',
    description: 'We never cut corners. Every project receives the same meticulous attention to detail, from preparation to final walkthrough.',
  },
  {
    title: 'Customer Focused',
    description: 'Your satisfaction is our priority. We listen to your needs, communicate clearly, and deliver results that exceed expectations.',
  },
  {
    title: 'Reliable Service',
    description: 'We show up on time, work efficiently, and complete projects on schedule. You can count on Paint-Techs.',
  },
  {
    title: 'Premium Materials',
    description: 'We use only top-quality paints and materials from trusted brands to ensure beautiful, long-lasting results.',
  },
];

const reasons = [
  'Licensed and fully insured for your protection',
  'Premium paints from Sherwin-Williams, Benjamin Moore, PPG',
  'Detailed preparation for lasting results',
  'Free estimates with transparent pricing',
  'Available 7 days a week, 8AM-10PM',
  'Satisfaction guaranteed on every project',
];

const teamFeatures = [
  'Background-checked professionals',
  'Ongoing training and education',
  'Years of combined experience',
  'Detail-oriented craftsmen',
  'Respectful and courteous',
  'Fully insured and bonded',
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={generateAboutPageSchema()} />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'About', url: `${BUSINESS_INFO.website}/about` },
        ])}
      />
      <Breadcrumbs items={[{ label: 'About' }]} />

      <PageHero
        title="About Paint-Techs LLC"
        description="We're a locally owned and operated painting company dedicated to transforming homes and businesses throughout Jacksonville and Northeast Florida with expert craftsmanship and exceptional service."
        image={{
          src: '/images/exterior-painting-atlantic-beach-fl-15.webp',
          alt: 'Single-story home with a freshly painted light exterior and white trim',
        }}
      >
        <Button href="/contact" variant="primary" size="lg">
          Contact Us
        </Button>
        <Button href="/gallery" variant="white" size="lg">
          See Our Work
        </Button>
      </PageHero>

      {/* Our Story */}
      <section className="section bg-white">
        <Container>
          <div className="grid lg:grid-cols-12 gap-x-8 gap-y-10 items-center">
            <div className="lg:col-span-6">
              <h2>Built on Quality and Trust</h2>
              <div className="mt-6 space-y-5 max-w-[60ch]">
                <p>
                  Paint-Techs LLC was founded with a simple mission: to provide Jacksonville homeowners and businesses with painting services that combine exceptional quality, fair pricing, and outstanding customer service.
                </p>
                <p>
                  We understand that your home is your most valuable asset and that your business represents your livelihood. That&apos;s why we approach every project with the care and attention it deserves, treating your property as if it were our own.
                </p>
                <p>
                  From small touch-up jobs to complete interior and exterior transformations, our experienced team has the skills, equipment, and dedication to deliver results that exceed your expectations.
                </p>
              </div>
            </div>
            <div className="lg:col-span-6">
              <Image
                src="/images/exterior-home-brown-garage-painttechs-sign.webp"
                alt="Home exterior painting project with a Paint-Techs sign on the front lawn"
                width={1500}
                height={1125}
                sizes="(min-width: 1024px) 584px, 100vw"
                className="w-full h-auto"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Our Values */}
      <section className="section bg-primer">
        <Container>
          <h2>Our Core Values</h2>
          <p className="lead mt-4">These principles guide everything we do at Paint-Techs</p>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {values.map((value) => (
              <div key={value.title}>
                <h3>{value.title}</h3>
                <p className="mt-2 text-ink-soft">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Why Choose */}
      <section className="section bg-white">
        <Container>
          <div className="grid lg:grid-cols-12 gap-x-8 gap-y-10 items-center">
            <div className="lg:col-span-7">
              <Image
                src="/images/exterior-painting-st-augustine-fl-13.webp"
                alt="White stucco home with brown trim behind a large oak tree after exterior painting"
                width={1600}
                height={1200}
                sizes="(min-width: 1024px) 684px, 100vw"
                className="w-full h-auto"
              />
            </div>
            <div className="lg:col-span-5">
              <h2>Why Choose Paint-Techs?</h2>
              <ul className="list-square mt-6 space-y-3">
                {reasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Our Team */}
      <section className="section bg-primer">
        <Container>
          <h2>Experienced Professionals You Can Trust</h2>
          <div className="mt-6 space-y-5 max-w-[60ch]">
            <p>
              Our painters aren&apos;t just employees, they&apos;re skilled craftsmen who take pride in their work. Each team member is carefully selected, background-checked, and trained to meet our high standards.
            </p>
            <p>
              We invest in ongoing training and education to ensure our team stays current with the latest techniques, products, and safety practices. When Paint-Techs arrives at your home, you can expect professionalism, respect, and expert workmanship.
            </p>
          </div>
          <h3 className="mt-12">Our Professional Team</h3>
          <ul className="list-square mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
            {teamFeatures.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <div className="mt-10">
            <Button href="/contact" variant="primary">
              Meet Our Team
            </Button>
          </div>
        </Container>
      </section>

      {/* Service Area */}
      <section className="section bg-white">
        <Container>
          <h2>Proudly Serving Jacksonville & Northeast Florida</h2>
          <p className="mt-6 max-w-[60ch]">
            As trusted <Link href="/" title="Jacksonville Painters - Home" className="link">Jacksonville painters</Link>, Paint-Techs LLC serves homeowners and businesses throughout the greater Jacksonville area, including Nocatee, Ponte Vedra Beach, Jacksonville Beach, Atlantic Beach, St. Augustine, Fernandina Beach, Middleburg, Orange Park, and Yulee.
          </p>
          <div className="mt-8">
            <Button href="/areas-we-serve" variant="outline">
              View All Service Areas
            </Button>
          </div>
        </Container>
      </section>

      <WhatsAppCTA
        title="Ready to Get Started?"
        subtitle="Contact us today for a free, no-obligation estimate on your painting project."
      />
    </>
  );
}

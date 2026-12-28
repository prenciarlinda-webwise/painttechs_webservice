import { Metadata } from 'next';
import Link from 'next/link';
import { Container, SectionHeading, Button, PageHero } from '@/components/ui';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import QuickQuoteForm from '@/components/features/QuickQuoteForm';
import { generateMetadata } from '@/lib/metadata';
import { generateContactPageSchema, generateBreadcrumbSchema } from '@/lib/schema';
import { BUSINESS_INFO } from '@/lib/constants';
import PhoneLink from '@/components/tracking/PhoneLink';
import EmailLink from '@/components/tracking/EmailLink';

export const metadata: Metadata = generateMetadata({
  title: 'Contact Paint-Techs LLC - Free Painting Estimates Jacksonville FL',
  description: `Contact Paint-Techs LLC for free painting estimates in Jacksonville, FL. Call ${BUSINESS_INFO.phone} or send a quote request. Available 7 days a week, 8AM-10PM.`,
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={generateContactPageSchema()} />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'Contact', url: `${BUSINESS_INFO.website}/contact` },
        ])}
      />
      <Breadcrumbs items={[{ label: 'Contact' }]} />

      <PageHero
        title="Get in Touch with Paint-Techs"
        description={
          <p>
            Ready to transform your space? Contact our{' '}
            <Link href="/" title="Jacksonville Painters - Home" className="link-light">Jacksonville painters</Link>{' '}
            for a free, no-obligation estimate. We&apos;re available 7 days a week to answer your questions.
          </p>
        }
      />

      {/* Contact Options */}
      <section className="section bg-white">
        <Container>
          <SectionHeading
            title="How would you like to reach us?"
            subtitle="Send a quote request through the form, call, or email. We respond within 24 hours."
          />

          <div className="grid lg:grid-cols-12 gap-x-8 gap-y-12 items-start">
            {/* Left column: call, email, business facts */}
            <div className="lg:col-span-6 space-y-10">
              <div>
                <h3>Call us</h3>
                <p className="mt-2 text-ink-soft">
                  Talk to a real estimator. {BUSINESS_INFO.hours.display}.
                </p>
                <div className="mt-4">
                  <PhoneLink location="body" className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                    Call {BUSINESS_INFO.phone}
                  </PhoneLink>
                </div>
              </div>

              <div>
                <h3>Email us</h3>
                <p className="mt-2 text-ink-soft">
                  Send project details. Reply within 24 hours.
                </p>
                <div className="mt-4">
                  <EmailLink
                    location="body"
                    subject="Painting Quote Request"
                    className="btn btn-outline"
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                </div>
              </div>

              <div>
                <h3>Business Information</h3>
                <div className="mt-2 space-y-1 text-ink-soft">
                  <p>{BUSINESS_INFO.name}, {BUSINESS_INFO.address.full}</p>
                  <p>Business Hours: {BUSINESS_INFO.hours.display}, Monday - Sunday</p>
                  <p>Service Area: Jacksonville & Northeast Florida, including Nocatee, Ponte Vedra, St. Augustine</p>
                </div>
                <p className="mt-4">
                  <a
                    href={BUSINESS_INFO.links.gmb}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    View on Google Maps
                  </a>
                </p>
              </div>
            </div>

            {/* Right column: quote form */}
            <div className="lg:col-span-6 flex lg:justify-end">
              <QuickQuoteForm locationName="Jacksonville" />
            </div>
          </div>

          {/* Map - Google Business Profile */}
          <div className="mt-16">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d883011.5245123599!2d-82.28811641930854!3d30.172458415508522!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xabf5561190f05815%3A0x564b53fd12603bd0!2sPaint-Techs%20LLC%20-%20Painting%20Company!5e0!3m2!1sen!2s!4v1767775457415!5m2!1sen!2s"
              width="100%"
              height="420"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Paint-Techs LLC on Google Maps"
            ></iframe>
          </div>
        </Container>
      </section>

      {/* FAQ Quick Section */}
      <section className="section bg-primer">
        <Container>
          <h2>Have Questions?</h2>
          <p className="mt-6 max-w-[60ch]">
            Check our frequently asked questions for quick answers, or reach out directly - we&apos;re always happy to help!
          </p>
          <div className="mt-8">
            <Button href="/faq" variant="outline">
              View FAQ
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

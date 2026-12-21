import { Metadata } from 'next';
import { Container, PageHero, FaqList } from '@/components/ui';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import WhatsAppCTA from '@/components/features/WhatsAppCTA';
import JsonLd from '@/components/seo/JsonLd';
import { generateFAQSchema, generateBreadcrumbSchema } from '@/lib/schema';
import { BUSINESS_INFO } from '@/lib/constants';
import { generateMetadata } from '@/lib/metadata';
import { faqData, getCategories, getFAQsByCategory } from '@/data/faq';

export const metadata: Metadata = generateMetadata({
  title: 'FAQ - Painting Questions Answered - Paint-Techs LLC',
  description: 'Frequently asked questions about painting services in Jacksonville, FL. Learn about our process, pricing, timelines, and more. Paint-Techs LLC has answers!',
  path: '/faq',
});

export default function FAQPage() {
  const categories = getCategories();

  return (
    <>
      <JsonLd data={generateFAQSchema(faqData)} />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'FAQ', url: `${BUSINESS_INFO.website}/faq` },
        ])}
      />

      <Breadcrumbs items={[{ label: 'FAQ' }]} />

      <PageHero
        title="Frequently Asked Questions"
        description="Find answers to common questions about our painting services, process, and what to expect when working with Paint-Techs LLC."
      />

      {/* FAQ Section */}
      <section className="section bg-white">
        <Container>
          <div className="space-y-16 md:space-y-20">
            {categories.map((category) => (
              <div key={category}>
                <h2>{category}</h2>
                <FaqList faqs={getFAQsByCategory(category)} defaultOpen={-1} className="mt-8 max-w-4xl" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <WhatsAppCTA
        title="Still Have Questions?"
        subtitle="Can't find the answer you're looking for? Our team is happy to help with any questions about your painting project."
      />
    </>
  );
}

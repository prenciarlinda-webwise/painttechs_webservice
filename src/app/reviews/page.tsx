import { Metadata } from 'next';
import { Container, Button, PageHero } from '@/components/ui';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import WhatsAppCTA from '@/components/features/WhatsAppCTA';
import GoogleReviewsEmbed from '@/components/features/GoogleReviewsEmbed';
import JsonLd from '@/components/seo/JsonLd';
import { generateReviewSchema, generateBreadcrumbSchema } from '@/lib/schema';
import { generateMetadata } from '@/lib/metadata';
import { getSortedTestimonials } from '@/data/testimonials';
import { BUSINESS_INFO } from '@/lib/constants';

export const metadata: Metadata = generateMetadata({
  title: 'Customer Reviews - 5-Star Rated Painters Jacksonville FL',
  description: 'Read what Jacksonville homeowners say about Paint-Techs LLC. 5-star rated painting contractor with hundreds of satisfied customers. See our reviews!',
  path: '/reviews',
});

export default function ReviewsPage() {
  const sortedReviews = getSortedTestimonials();

  return (
    <>
      <JsonLd
        data={generateReviewSchema(
          sortedReviews.map((t) => ({
            name: t.name,
            rating: t.rating,
            text: t.text,
            date: t.date,
          }))
        )}
      />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'Reviews', url: `${BUSINESS_INFO.website}/reviews` },
        ])}
      />

      <Breadcrumbs items={[{ label: 'Reviews' }]} />

      <PageHero
        title="Real Reviews from Real Customers"
        description={
          <p>
            Our commitment to quality speaks through our customers. See why Jacksonville homeowners choose Paint-Techs for their painting projects.
          </p>
        }
      />

      {/* Google reviews */}
      <section className="section bg-white">
        <Container>
          <GoogleReviewsEmbed reviews={sortedReviews} writeReviewLink={false} />
        </Container>
      </section>

      {/* Leave a review */}
      <section className="py-16 md:py-20 bg-primer">
        <Container>
          <h2>Had a Great Experience?</h2>
          <p className="lead mt-4">
            We&apos;d love to hear from you! Your feedback helps us improve and helps other homeowners find quality painting services.
          </p>
          <div className="mt-8">
            <Button href={`${BUSINESS_INFO.links.gmbSearch}`} variant="outline" external>
              Leave a Review on Google
            </Button>
          </div>
        </Container>
      </section>

      <WhatsAppCTA />
    </>
  );
}

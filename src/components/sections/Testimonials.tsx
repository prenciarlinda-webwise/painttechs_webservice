import { Container } from '@/components/ui';
import GoogleReviewsSlider from '@/components/features/GoogleReviewsSlider';
import { getSortedTestimonials } from '@/data/testimonials';

export default function Testimonials() {
  const sortedReviews = getSortedTestimonials();

  return (
    <section className="section bg-white">
      <Container>
        <div className="mb-10 md:mb-12">
          <h2>What Our Customers Say</h2>
          <p className="lead mt-4">See what Jacksonville homeowners say about us on Google.</p>
        </div>

        <GoogleReviewsSlider reviews={sortedReviews} />
      </Container>
    </section>
  );
}

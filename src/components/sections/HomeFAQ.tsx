import Link from 'next/link';
import { Container, FaqList } from '@/components/ui';

interface FAQ {
  question: string;
  answer: string;
}

interface HomeFAQProps {
  faqs: FAQ[];
}

export default function HomeFAQ({ faqs }: HomeFAQProps) {
  return (
    <section className="section bg-white">
      <Container>
        <h2>Frequently Asked Questions</h2>
        <p className="lead mt-4">
          Get answers to common questions about our painting services in Jacksonville, FL
        </p>

        <FaqList faqs={faqs} className="mt-10 max-w-[52rem]" />

        <p className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <Link href="/faq" title="Painting FAQs - Common Questions Answered" className="link">
            View All FAQs
          </Link>
          <Link href="/contact" title="Contact Jacksonville Painters - Free Estimate" className="link">
            Contact Us
          </Link>
        </p>
      </Container>
    </section>
  );
}

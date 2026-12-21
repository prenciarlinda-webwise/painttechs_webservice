import Image from 'next/image';
import { Container, Button } from '@/components/ui';

const POINTS = [
  {
    title: 'Licensed & Insured',
    description: 'Fully licensed painting contractor with comprehensive insurance coverage.',
  },
  {
    title: 'Premium Quality',
    description: 'We use only top-tier paints from Sherwin-Williams, Benjamin Moore, and PPG.',
  },
  {
    title: 'Always Available',
    description: 'Open 7 days a week, 8AM-10PM. We work around your schedule.',
  },
  {
    title: 'Expert Team',
    description: 'Skilled painters with years of experience and attention to detail.',
  },
];

export default function About() {
  return (
    <section className="section bg-primer">
      <Container>
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2>Jacksonville&apos;s trusted painting company and contractor team</h2>
            <p className="mt-6">
              Paint-Techs LLC is a locally owned and operated painting company and painting contractor serving Jacksonville and Northeast Florida. We take pride in delivering exceptional painting services with a focus on quality, reliability, and customer satisfaction.
            </p>
            <p className="mt-4 text-ink-soft">
              Our experienced team handles projects of all sizes, from single-room refreshes to complete interior and exterior transformations. We use premium paints designed for Florida&apos;s unique climate and always prepare surfaces properly for lasting results.
            </p>
            <div className="mt-8">
              <Button href="/about" variant="outline" title="About Paint-Techs LLC Jacksonville Painters">
                Learn More About Us
              </Button>
            </div>
          </div>

          <Image
            src="/images/exterior-home-brown-garage-painttechs-sign.webp"
            alt="Finished exterior with a Paint-Techs yard sign on the front lawn"
            title="Exterior House Painting by Jacksonville Painters"
            width={1500}
            height={1125}
            sizes="(min-width: 1024px) 600px, 100vw"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-8 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {POINTS.map((point) => (
            <div key={point.title}>
              <h3>{point.title}</h3>
              <p className="mt-2 text-ink-soft">{point.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

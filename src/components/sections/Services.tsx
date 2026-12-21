import Image from 'next/image';
import Link from 'next/link';
import { Container, CropImage } from '@/components/ui';
import { SERVICES } from '@/lib/constants';

// One real job photo per service. The cabinet photo is the "after" half of the
// combined before/after file, cut out with CropImage.
const SERVICE_PHOTOS: Record<string, { src: string; alt: string }> = {
  'commercial-painting': {
    src: '/images/commercial-painting-contractor-florida.webp',
    alt: 'Commercial retail renovation workmanship Jacksonville FL',
  },
  'exterior-painting': {
    src: '/images/exterior-painting-st-augustine-fl-13.webp',
    alt: 'White stucco home with brown trim after exterior painting',
  },
  'interior-painting': {
    src: '/images/interior-dining-room-gray-walls-chandelier.webp',
    alt: 'Dining room with gray walls, white chair rail and trim after interior painting',
  },
  'pool-deck-painting': {
    src: '/images/exterior-poolside-home-white-stucco.webp',
    alt: 'White stucco home with a pool and pool deck',
  },
};

export default function Services() {
  return (
    <section className="section bg-primer">
      <Container>
        <div className="mb-10 md:mb-14">
          <h2>Our Painting Services</h2>
          <p className="lead mt-4">
            From interior refreshes to complete exterior transformations, Paint-Techs delivers exceptional results for every project.
          </p>
        </div>

        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, index) => {
            const photo = SERVICE_PHOTOS[service.id];
            const large = index < 2;
            return (
              <Link
                key={service.id}
                href={`/${service.slug}`}
                title={`${service.name} Jacksonville FL`}
                className={`group block ${index === 0 ? 'sm:col-span-2' : ''} ${large ? 'lg:col-span-3' : 'lg:col-span-2'}`}
              >
                {photo ? (
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={1200}
                    height={800}
                    sizes={large ? '(min-width: 1024px) 600px, 100vw' : '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw'}
                    className="aspect-[3/2] w-full object-cover"
                  />
                ) : (
                  <CropImage
                    src="/images/cabinet-painting-before-after-nocatee-before-after.webp"
                    alt="Kitchen cabinets after refinishing in white, Nocatee FL"
                    sourceWidth={1024}
                    sourceHeight={1024}
                    crop={{ x: 522, y: 300, width: 486, height: 324 }}
                    sizes="(min-width: 1024px) 850px, 220vw"
                  />
                )}
                <h3 className="mt-5 group-hover:text-cobalt transition-colors">{service.name}</h3>
                <p className="mt-2 max-w-[46ch] text-ink-soft">{service.shortDescription}</p>
              </Link>
            );
          })}
        </div>

        <p className="mt-12 md:mt-16">
          <Link href="/services" title="All Painting Services Jacksonville FL" className="btn btn-outline">
            View All Services
          </Link>
        </p>
      </Container>
    </section>
  );
}

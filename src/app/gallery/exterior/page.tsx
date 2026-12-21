import Link from 'next/link';
import { Container, SectionHeading, PageHero } from '@/components/ui';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import WhatsAppCTA from '@/components/features/WhatsAppCTA';
import ProjectGallery from '@/components/features/ProjectGallery';
import { getProjectsByCategory } from '@/data/gallery';
import JsonLd from '@/components/seo/JsonLd';
import { generateGalleryCategorySchema, generateBreadcrumbSchema } from '@/lib/schema';
import { BUSINESS_INFO } from '@/lib/constants';

const exteriorProjects = getProjectsByCategory('Exterior');
const schemaProjects = exteriorProjects.map(p => ({
  title: p.title,
  image: p.images[0].src,
  location: p.location,
  description: p.description,
}));

export default function ExteriorGalleryPage() {
  return (
    <>
      <JsonLd data={generateGalleryCategorySchema('Exterior', schemaProjects)} />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'Gallery', url: `${BUSINESS_INFO.website}/gallery` },
          { name: 'Exterior Painting', url: `${BUSINESS_INFO.website}/gallery/exterior` },
        ])}
      />
      <Breadcrumbs items={[{ label: 'Gallery', href: '/gallery' }, { label: 'Exterior Painting' }]} />

      <PageHero
        title="Exterior Painting Gallery"
        description="Browse our portfolio of exterior painting projects throughout Jacksonville and Northeast Florida. From beachfront homes to historic properties, see how we transform home exteriors with premium paints and expert craftsmanship."
        image={{
          src: '/images/exterior-painting-middleburg-fl-17.webp',
          alt: 'Single-story home with a freshly painted exterior and green lawn',
        }}
      />

      {/* Projects */}
      <section className="section bg-white">
        <Container>
          <nav aria-label="Gallery categories" className="flex flex-wrap gap-2 mb-6">
            <Link href="/gallery" className="btn btn-sm btn-outline">
              All Projects
            </Link>
            <span aria-current="page" className="btn btn-sm btn-primary cursor-default">
              Exterior Painting
            </span>
            <Link href="/gallery/interior" className="btn btn-sm btn-outline">
              Interior Painting
            </Link>
            <Link href="/gallery/cabinet" className="btn btn-sm btn-outline">
              Cabinet Painting
            </Link>
          </nav>
          <p className="text-ink-soft mb-12">
            Showing <span className="font-semibold text-ink">{exteriorProjects.length}</span> exterior painting projects
          </p>

          <ProjectGallery
            projects={exteriorProjects}
            emptyMessage="No exterior projects are published in the gallery yet."
          />
        </Container>
      </section>

      {/* Why Choose Section */}
      <section className="section bg-primer">
        <Container>
          <SectionHeading
            title="Expert Exterior Painting"
            subtitle="Our exterior painting services protect and beautify your home against Florida's challenging climate."
          />

          <div className="grid md:grid-cols-3 gap-x-8 gap-y-10">
            <div>
              <h3>UV Protection</h3>
              <p className="mt-2 text-ink-soft">
                Premium paints with UV-resistant additives prevent fading and maintain vibrant colors despite Florida&apos;s intense sun.
              </p>
            </div>
            <div>
              <h3>Weather Resistant</h3>
              <p className="mt-2 text-ink-soft">
                Marine-grade coatings and salt-resistant paints for coastal properties that withstand humidity and storms.
              </p>
            </div>
            <div>
              <h3>Lasting Protection</h3>
              <p className="mt-2 text-ink-soft">
                Thorough surface preparation and quality materials ensure your exterior paint job lasts 8-10 years.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <WhatsAppCTA
        title="Ready for a Stunning Exterior?"
        subtitle="Get a free quote for your exterior painting project today!"
      />
    </>
  );
}

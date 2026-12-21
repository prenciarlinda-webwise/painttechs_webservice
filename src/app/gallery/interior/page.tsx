import Link from 'next/link';
import { Container, SectionHeading, PageHero } from '@/components/ui';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import WhatsAppCTA from '@/components/features/WhatsAppCTA';
import ProjectGallery from '@/components/features/ProjectGallery';
import { getProjectsByCategory } from '@/data/gallery';
import JsonLd from '@/components/seo/JsonLd';
import { generateGalleryCategorySchema, generateBreadcrumbSchema } from '@/lib/schema';
import { BUSINESS_INFO } from '@/lib/constants';

const interiorProjects = getProjectsByCategory('Interior');
const schemaProjects = interiorProjects.map(p => ({
  title: p.title,
  image: p.images[0].src,
  location: p.location,
  description: p.description,
}));

export default function InteriorGalleryPage() {
  return (
    <>
      <JsonLd data={generateGalleryCategorySchema('Interior', schemaProjects)} />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'Gallery', url: `${BUSINESS_INFO.website}/gallery` },
          { name: 'Interior Painting', url: `${BUSINESS_INFO.website}/gallery/interior` },
        ])}
      />
      <Breadcrumbs items={[{ label: 'Gallery', href: '/gallery' }, { label: 'Interior Painting' }]} />

      <PageHero
        title="Interior Painting Gallery"
        description="Explore our interior painting transformations throughout Jacksonville homes. From open concept living spaces to cozy bedrooms, see how professional painting can completely refresh your interior spaces."
        image={{
          src: '/images/interior-dining-room-gray-walls-chandelier.webp',
          alt: 'Dining room with freshly painted gray walls and a chair rail',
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
              Interior Painting
            </span>
            <Link href="/gallery/exterior" className="btn btn-sm btn-outline">
              Exterior Painting
            </Link>
            <Link href="/gallery/cabinet" className="btn btn-sm btn-outline">
              Cabinet Painting
            </Link>
          </nav>
          <p className="text-ink-soft mb-12">
            Showing <span className="font-semibold text-ink">{interiorProjects.length}</span> interior painting projects
          </p>

          <ProjectGallery
            projects={interiorProjects}
            emptyMessage="No interior projects are published in the gallery yet."
          />
        </Container>
      </section>

      {/* Why Choose Section */}
      <section className="section bg-primer">
        <Container>
          <SectionHeading
            title="Professional Interior Painting"
            subtitle="Transform your living spaces with expert color consultation and flawless application."
          />

          <div className="grid md:grid-cols-3 gap-x-8 gap-y-10">
            <div>
              <h3>Color Expertise</h3>
              <p className="mt-2 text-ink-soft">
                Professional color consultation to help you choose the perfect palette for your space and lighting.
              </p>
            </div>
            <div>
              <h3>Flawless Finish</h3>
              <p className="mt-2 text-ink-soft">
                Meticulous preparation and expert techniques ensure smooth, even coverage with crisp, clean lines.
              </p>
            </div>
            <div>
              <h3>Clean & Tidy</h3>
              <p className="mt-2 text-ink-soft">
                We protect your furniture and floors, leaving your home cleaner than we found it.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <WhatsAppCTA
        title="Ready to Refresh Your Interior?"
        subtitle="Get a free quote for your interior painting project today!"
      />
    </>
  );
}

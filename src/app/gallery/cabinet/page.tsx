import Link from 'next/link';
import { Container, SectionHeading, PageHero } from '@/components/ui';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import WhatsAppCTA from '@/components/features/WhatsAppCTA';
import ProjectGallery from '@/components/features/ProjectGallery';
import { getProjectsByCategory } from '@/data/gallery';
import JsonLd from '@/components/seo/JsonLd';
import { generateGalleryCategorySchema, generateBreadcrumbSchema } from '@/lib/schema';
import { BUSINESS_INFO } from '@/lib/constants';

const cabinetProjects = getProjectsByCategory('Cabinet');
const schemaProjects = cabinetProjects.map(p => ({
  title: p.title,
  image: p.images[0].src,
  location: p.location,
  description: p.description,
}));

export default function CabinetGalleryPage() {
  return (
    <>
      <JsonLd data={generateGalleryCategorySchema('Cabinet', schemaProjects)} />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'Gallery', url: `${BUSINESS_INFO.website}/gallery` },
          { name: 'Cabinet Painting', url: `${BUSINESS_INFO.website}/gallery/cabinet` },
        ])}
      />
      <Breadcrumbs items={[{ label: 'Gallery', href: '/gallery' }, { label: 'Cabinet Painting' }]} />

      <PageHero
        title="Cabinet Painting Gallery"
        description="See our stunning cabinet transformations throughout Northeast Florida. From dated oak to modern white, two-tone designs to custom finishes, discover how cabinet refinishing can completely transform your kitchen at a fraction of replacement cost."
      />

      {/* Projects */}
      <section className="section bg-white">
        <Container>
          <nav aria-label="Gallery categories" className="flex flex-wrap gap-2 mb-6">
            <Link href="/gallery" className="btn btn-sm btn-outline">
              All Projects
            </Link>
            <span aria-current="page" className="btn btn-sm btn-primary cursor-default">
              Cabinet Painting
            </span>
            <Link href="/gallery/exterior" className="btn btn-sm btn-outline">
              Exterior Painting
            </Link>
            <Link href="/gallery/interior" className="btn btn-sm btn-outline">
              Interior Painting
            </Link>
          </nav>
          <p className="text-ink-soft mb-12">
            Showing <span className="font-semibold text-ink">{cabinetProjects.length}</span> cabinet painting projects
          </p>

          <ProjectGallery
            projects={cabinetProjects}
            emptyMessage="No cabinet projects are published in the gallery yet."
          />
        </Container>
      </section>

      {/* Why Choose Section */}
      <section className="section bg-primer">
        <Container>
          <SectionHeading
            title="Cabinet Refinishing Excellence"
            subtitle="Transform your kitchen for a fraction of the cost of replacement with our professional cabinet painting services."
          />

          <div className="grid md:grid-cols-3 gap-x-8 gap-y-10">
            <div>
              <h3>Cost-Effective</h3>
              <p className="mt-2 text-ink-soft">
                Get a brand-new kitchen look at 20-30% of the cost of full cabinet replacement.
              </p>
            </div>
            <div>
              <h3>Factory Finish</h3>
              <p className="mt-2 text-ink-soft">
                Professional spray application delivers a smooth, durable finish that looks like new factory cabinets.
              </p>
            </div>
            <div>
              <h3>Quick Turnaround</h3>
              <p className="mt-2 text-ink-soft">
                Most cabinet projects completed in 3-5 days with minimal disruption to your daily life.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <WhatsAppCTA
        title="Ready to Transform Your Cabinets?"
        subtitle="Get a free quote for your cabinet refinishing project today!"
      />
    </>
  );
}

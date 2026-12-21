import { Container, SectionHeading, Button, PageHero } from '@/components/ui';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import WhatsAppCTA from '@/components/features/WhatsAppCTA';
import ProjectGallery from '@/components/features/ProjectGallery';
import { galleryProjects, getAllCategories } from '@/data/gallery';

const categories = getAllCategories();

export default function GalleryPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Gallery' }]} />

      <PageHero
        title="Our Work"
        description="Browse our portfolio of completed painting projects throughout Jacksonville and Northeast Florida. Each project showcases our commitment to quality and attention to detail."
        image={{
          src: '/images/exterior-painting-jacksonville-beach-fl-14.webp',
          alt: 'White stucco home with brown roof and paver driveway after exterior painting',
        }}
      >
        <Button href="/contact" variant="primary" size="lg">
          Contact Us
        </Button>
      </PageHero>

      {/* Projects */}
      <section className="section bg-white">
        <Container>
          <ProjectGallery projects={galleryProjects} categories={categories} />
        </Container>
      </section>

      {/* Paint-Techs Difference */}
      <section className="section bg-primer">
        <Container>
          <SectionHeading
            title="The Paint-Techs Difference"
            subtitle="Our meticulous preparation and expert application techniques deliver transformations you'll love."
          />

          <div className="grid md:grid-cols-3 gap-x-8 gap-y-10">
            <div>
              <h3>Proper Preparation</h3>
              <p className="mt-2 text-ink-soft">
                We never skip steps. Thorough prep work ensures your paint job looks beautiful and lasts for years.
              </p>
            </div>
            <div>
              <h3>Premium Materials</h3>
              <p className="mt-2 text-ink-soft">
                We use only top-quality paints from Sherwin-Williams and Benjamin Moore for vibrant color and lasting durability.
              </p>
            </div>
            <div>
              <h3>Clean Results</h3>
              <p className="mt-2 text-ink-soft">
                Crisp lines, even coverage, and protected surfaces. We leave your home cleaner than we found it.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <WhatsAppCTA
        title="Ready to Start Your Project?"
        subtitle="Let's discuss how we can transform your space. Get a free quote today!"
      />
    </>
  );
}

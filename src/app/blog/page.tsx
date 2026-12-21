import { Metadata } from 'next';
import { Container, PageHero } from '@/components/ui';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import WhatsAppCTA from '@/components/features/WhatsAppCTA';
import BlogPostTile from '@/components/features/BlogPostTile';
import { getTileImage } from '@/components/features/blogImages';
import JsonLd from '@/components/seo/JsonLd';
import { generateMetadata } from '@/lib/metadata';
import { generateBlogListSchema, generateBreadcrumbSchema } from '@/lib/schema';
import { blogPosts } from '@/data/blog-posts';
import { BUSINESS_INFO } from '@/lib/constants';

export const metadata: Metadata = generateMetadata({
  title: 'Painting Tips & Blog - Paint-Techs LLC Jacksonville FL',
  description: 'Expert painting tips, guides, and advice from Jacksonville painting professionals. Learn about color selection, preparation, maintenance, and more.',
  path: '/blog',
});

export default function BlogPage() {
  const blogSchemaData = blogPosts.map((post) => ({
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    publishedAt: post.publishedAt,
  }));

  const sortedPosts = [...blogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  // Posts with a usable photo are shown as photo tiles, three to a row. The
  // grid only takes full rows; anything left over joins the text list below.
  const withPhoto = sortedPosts.filter((post) => getTileImage(post.featuredImage));
  const photoPosts = withPhoto.slice(0, Math.floor(withPhoto.length / 3) * 3);
  const textPosts = sortedPosts.filter((post) => !photoPosts.includes(post));
  const oddPhotoCount = photoPosts.length % 2 === 1;

  return (
    <>
      <JsonLd data={generateBlogListSchema(blogSchemaData)} />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'Blog', url: `${BUSINESS_INFO.website}/blog` },
        ])}
      />
      <Breadcrumbs items={[{ label: 'Blog' }]} />

      <PageHero
        title="Painting Tips & Expert Advice"
        description="Helpful guides, tips, and insights from our professional painting team. Learn how to get the best results for your home painting projects."
      />

      {/* Blog posts with photos */}
      {photoPosts.length > 0 && (
        <section className="section bg-white">
          <Container>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
              {photoPosts.map((post, index) => (
                <div
                  key={post.id}
                  className={oddPhotoCount && index === photoPosts.length - 1 ? 'sm:max-lg:col-span-2' : undefined}
                >
                  <BlogPostTile post={post} as="h2" />
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Remaining posts as plain text */}
      {textPosts.length > 0 && (
        <section className={`section ${photoPosts.length > 0 ? 'bg-primer' : 'bg-white'}`}>
          <Container>
            <div className="sm:columns-2 lg:columns-3 gap-x-8">
              {textPosts.map((post) => (
                <div key={post.id} className="break-inside-avoid mb-12">
                  <BlogPostTile post={{ ...post, featuredImage: undefined }} as="h2" />
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      <WhatsAppCTA
        title="Need Professional Painting Help?"
        subtitle="While our blog provides helpful DIY tips, some projects are best left to professionals. Contact Paint-Techs for expert painting services in Jacksonville."
      />
    </>
  );
}

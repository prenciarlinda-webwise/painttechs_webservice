import Image from 'next/image';
import Link from 'next/link';
import { Container, CropImage } from '@/components/ui';
import { getBlogPostBySlug } from '@/data/blog-posts';
import { getTileImage } from '@/components/features/blogImages';

// Shown when a post's own photo is too small to use as a tile.
const FALLBACK_PHOTOS = [
  '/images/exterior-stucco-home-white-walls-ladder.webp',
  '/images/exterior-poolside-home-white-stucco.webp',
  '/images/exterior-stucco-home-dark-trim-hedges.webp',
];

interface RelatedArticlesProps {
  /** Blog post slugs to feature, in display order. Missing slugs are skipped. */
  slugs: string[];
  title?: string;
  subtitle?: string;
  /** Tailwind background utility for the section. */
  background?: string;
}

/**
 * Renders a row of related blog posts. Used on service and location pages
 * to pass internal-link authority from commercial pages into the blog cluster.
 * Returns null when none of the slugs resolve, so it is safe to drop anywhere.
 */
export default function RelatedArticles({
  slugs,
  title = 'Painting tips and guides',
  subtitle = 'Helpful reading from the Paint-Techs team before your project.',
  background = 'bg-primer',
}: RelatedArticlesProps) {
  const posts = slugs
    .map((slug) => getBlogPostBySlug(slug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post))
    .slice(0, 3);

  if (posts.length === 0) return null;

  const columns = posts.length === 3 ? 'md:grid-cols-3' : posts.length === 2 ? 'md:grid-cols-2' : '';
  // Every tile gets a photo so the row stays even: the post's own image when it
  // is large enough, otherwise a project photo not already used in the row.
  const used = new Set(posts.map((post) => post.featuredImage));
  const tiles = posts.map((post) => {
    const own = getTileImage(post.featuredImage);
    if (own) return { post, image: own };
    const spare = FALLBACK_PHOTOS.find((src) => !used.has(src));
    if (spare) used.add(spare);
    return { post, image: getTileImage(spare) };
  });
  const withPhotos = tiles.every((tile) => tile.image);

  return (
    <section className={`section ${background}`}>
      <Container>
        <div className="mb-10 md:mb-14">
          <h2>{title}</h2>
          <p className="lead mt-4">{subtitle}</p>
        </div>

        <div className={`grid gap-x-8 gap-y-12 ${columns}`}>
          {tiles.map(({ post, image }) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
              {withPhotos && image && image.kind === 'crop' && (
                <CropImage
                  src={image.src}
                  alt=""
                  sourceWidth={image.size.width}
                  sourceHeight={image.size.height}
                  crop={image.crop}
                  sizes="(min-width: 768px) 820px, 200vw"
                  className="mb-5"
                />
              )}
              {withPhotos && image && image.kind === 'cover' && (
                <Image
                  src={image.src}
                  alt=""
                  width={800}
                  height={533}
                  sizes="(min-width: 768px) 400px, 100vw"
                  className="mb-5 aspect-[3/2] w-full object-cover"
                />
              )}
              <p className="text-sm text-ink-soft">
                {post.category}, {post.readingTime}
              </p>
              <h3 className="mt-2 group-hover:text-cobalt transition-colors">{post.title}</h3>
              <p className="mt-3 text-ink-soft line-clamp-3">{post.excerpt}</p>
              <span className="link mt-4 inline-block">Read article</span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

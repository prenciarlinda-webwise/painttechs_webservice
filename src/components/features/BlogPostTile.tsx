import Image from 'next/image';
import Link from 'next/link';
import { CropImage } from '@/components/ui';
import type { BlogPost } from '@/data/blog-posts';
import { getTileImage } from './blogImages';

interface BlogPostTileProps {
  post: BlogPost;
  /** Heading level for the post title. */
  as?: 'h2' | 'h3';
  sizes?: string;
  showExcerpt?: boolean;
}

const TITLE_CLASS = 'text-xl font-bold leading-snug tracking-normal';

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

// A blog post as a photo tile: featured image with the text beneath it, no box.
// Posts without a usable image fall back to plain text.
export default function BlogPostTile({
  post,
  as: Heading = 'h3',
  sizes = '(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw',
  showExcerpt = true,
}: BlogPostTileProps) {
  const image = getTileImage(post.featuredImage);
  const meta = (
    <p className="text-sm text-ink-soft">
      {post.category}, <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>, {post.readingTime}
    </p>
  );

  if (!image) {
    return (
      <div>
        {meta}
        <Heading className={`${TITLE_CLASS} mt-2`}>{post.title}</Heading>
        {showExcerpt && <p className="mt-2 text-ink-soft line-clamp-3">{post.excerpt}</p>}
        <p className="mt-3">
          <Link href={`/blog/${post.slug}`} className="link" aria-label={`Read more: ${post.title}`}>
            Read More
          </Link>
        </p>
      </div>
    );
  }

  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <div className="overflow-hidden bg-primer">
        {image.kind === 'crop' ? (
          <CropImage
            src={image.src}
            alt=""
            sourceWidth={image.size.width}
            sourceHeight={image.size.height}
            crop={image.crop}
            sizes="(min-width: 1024px) 820px, 200vw"
          />
        ) : (
          <div className="relative aspect-[3/2]">
            <Image
              src={image.src}
              alt=""
              fill
              sizes={sizes}
              className="object-cover"
            />
          </div>
        )}
      </div>
      <div className="mt-4">
        {meta}
        <Heading className={`${TITLE_CLASS} mt-2 group-hover:underline underline-offset-4 decoration-1`}>{post.title}</Heading>
        {showExcerpt && <p className="mt-2 text-ink-soft line-clamp-3">{post.excerpt}</p>}
      </div>
    </Link>
  );
}

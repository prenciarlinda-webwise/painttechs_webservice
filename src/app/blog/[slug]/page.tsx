import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Container, PageHero, FaqList } from '@/components/ui';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import WhatsAppCTA from '@/components/features/WhatsAppCTA';
import BlogPostTile from '@/components/features/BlogPostTile';
import { getPublicImageSize } from '@/components/features/blogImages';
import JsonLd from '@/components/seo/JsonLd';
import { generateArticleSchema, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/schema';
import { blogPosts, getBlogPostBySlug, getRecentPosts } from '@/data/blog-posts';
import { BUSINESS_INFO, getWhatsAppLink } from '@/lib/constants';
import PhoneLink, { PHONE_LINK_TARGET, linkPhones } from '@/components/tracking/PhoneLink';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: 'Post Not Found' };
  }

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `${BUSINESS_INFO.website}/blog/${slug}` },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: `${BUSINESS_INFO.website}/blog/${slug}`,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      ...(post.featuredImage && { images: [{ url: post.featuredImage, width: 1200, height: 630 }] }),
    },
  };
}

// Extract H2 headings for table of contents
function extractHeadings(content: string): { id: string; text: string }[] {
  return content.split('\n')
    .filter((line) => line.startsWith('## '))
    .map((line) => {
      const text = line.slice(3).trim();
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      return { id, text };
    });
}

// Render inline markdown: **bold**, [links](url). A link written as [words](phone) is a
// phone link, and the business number written out in a sentence becomes one as well.
function renderInline(text: string) {
  const parts: React.ReactNode[] = [];
  // Match bold and links
  const regex = /(\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\))/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(linkPhones(text.slice(lastIndex, match.index)));
    }
    if (match[2]) {
      // Bold
      parts.push(<strong key={match.index} className="font-bold">{linkPhones(match[2])}</strong>);
    } else if (match[3] && match[4] === PHONE_LINK_TARGET) {
      // Phone link
      parts.push(
        <PhoneLink key={match.index} location="body" className="link">
          {match[3]}
        </PhoneLink>
      );
    } else if (match[3] && match[4]) {
      // Link
      const isExternal = /^https?:\/\//.test(match[4]);
      parts.push(
        <Link
          key={match.index}
          href={match[4]}
          {...(isExternal ? { target: '_blank', rel: 'noopener' } : {})}
          className="link"
        >
          {match[3]}
        </Link>
      );
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    parts.push(linkPhones(text.slice(lastIndex)));
  }
  return parts.length > 0 ? parts : text;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const recentPosts = getRecentPosts(4).filter((p) => p.slug !== slug).slice(0, 3);
  const headings = [
    ...extractHeadings(post.content),
    ...(post.faqs && post.faqs.length > 0
      ? [{ id: 'frequently-asked-questions', text: 'Frequently asked questions' }]
      : []),
  ];
  const publishDate = new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const updateDate = new Date(post.updatedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  // Extract first paragraph as the direct answer
  const contentLines = post.content.split('\n').filter((l) => l.trim() !== '');
  const firstParagraphIndex = contentLines.findIndex((l) => !l.startsWith('#') && !l.startsWith('!') && !l.startsWith('-') && !l.startsWith('**') && l.trim().length > 50);
  const directAnswer = firstParagraphIndex >= 0 ? contentLines[firstParagraphIndex] : post.excerpt;

  // Build content lines for rendering (skip the first H1 and the direct answer paragraph)
  let skippedDirectAnswer = false;
  let insertedMidCTA = false;
  const midpoint = Math.floor(headings.length / 2);
  let h2Count = 0;

  return (
    <>
      <JsonLd
        data={generateArticleSchema(
          post.title,
          post.excerpt,
          `${BUSINESS_INFO.website}/blog/${slug}`,
          post.publishedAt,
          post.updatedAt,
          post.author,
          post.featuredImage,
          post.category,
          post.tags
        )}
      />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Home', url: BUSINESS_INFO.website },
          { name: 'Blog', url: `${BUSINESS_INFO.website}/blog` },
          { name: post.title, url: `${BUSINESS_INFO.website}/blog/${slug}` },
        ])}
      />
      {post.faqs && post.faqs.length > 0 && (
        <JsonLd data={generateFAQSchema(post.faqs)} />
      )}

      <Breadcrumbs
        items={[
          { label: 'Blog', href: '/blog' },
          { label: post.title },
        ]}
      />

      {/* Article Header */}
      <PageHero
        longTitle
        title={post.title}
        description={
          <div className="text-base">
            {/* E-E-A-T: Author attribution */}
            <p>Written by {post.author}</p>
            <p className="text-night-soft">
              {post.category}, <time dateTime={post.publishedAt}>{publishDate}</time>
              {post.publishedAt !== post.updatedAt ? `, updated ${updateDate}` : ''}, {post.readingTime}
            </p>
          </div>
        }
      />

      {/* Article Content */}
      <section className="section bg-white">
        <Container>
          <div className="grid lg:grid-cols-12 gap-x-8 gap-y-12">
            {/* Main Content */}
            <article className="lg:col-span-8 min-w-0">
              {/* Direct answer: immediately answers the user's query */}
              <p className="text-xl leading-relaxed mb-8">{renderInline(directAnswer)}</p>

              {/* Rendered Content */}
              <div className="prose max-w-none">
                {(() => {
                  // First pass: collapse consecutive pipe-delimited lines into table
                  // blocks so the line-by-line renderer below can emit a single <table>.
                  type Block = { kind: 'line'; text: string } | { kind: 'table'; rows: string[][] };
                  const lines = post.content.split('\n');
                  const blocks: Block[] = [];
                  let i = 0;
                  while (i < lines.length) {
                    const line = lines[i];
                    const isPipeRow = /^\s*\|.*\|\s*$/.test(line);
                    if (isPipeRow) {
                      const rowLines: string[] = [];
                      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) {
                        rowLines.push(lines[i]);
                        i++;
                      }
                      if (rowLines.length >= 2 && /^\s*\|[\s:|-]+\|\s*$/.test(rowLines[1])) {
                        const parseRow = (r: string) =>
                          r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
                        const rows = [parseRow(rowLines[0]), ...rowLines.slice(2).map(parseRow)];
                        blocks.push({ kind: 'table', rows });
                        continue;
                      }
                      // Not a valid table — push the lines back individually
                      for (const rl of rowLines) blocks.push({ kind: 'line', text: rl });
                      continue;
                    }
                    blocks.push({ kind: 'line', text: line });
                    i++;
                  }
                  return blocks;
                })().map((block, index) => {
                  if (block.kind === 'table') {
                    const [header, ...body] = block.rows;
                    return (
                      <div key={index} className="not-prose my-8 overflow-x-auto">
                        <table className="w-full text-base text-left">
                          <thead>
                            <tr>
                              {header.map((cell, ci) => (
                                <th key={ci} className="py-3 pr-6 last:pr-0 font-bold align-bottom border-b border-line">{renderInline(cell)}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {body.map((row, ri) => (
                              <tr key={ri}>
                                {row.map((cell, ci) => (
                                  <td key={ci} className="py-3 pr-6 last:pr-0 align-top border-b border-line">{renderInline(cell)}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  }
                  const line = block.text;
                  // Skip H1
                  if (line.startsWith('# ') && !line.startsWith('## ')) return null;

                  // Skip the direct answer paragraph (already shown above)
                  if (!skippedDirectAnswer && line.trim() === directAnswer.trim()) {
                    skippedDirectAnswer = true;
                    return null;
                  }

                  // Images: shown at their real proportions, never enlarged past their pixel size
                  const imageMatch = line.match(/!\[(.*?)\]\((.*?)\)/);
                  if (imageMatch) {
                    const size = getPublicImageSize(imageMatch[2]) ?? { width: 1200, height: 800 };
                    const maxWidth = size.height > size.width ? Math.min(size.width, 520) : size.width;
                    return (
                      <figure key={index} className="not-prose my-10">
                        <Image
                          src={imageMatch[2]}
                          alt={imageMatch[1]}
                          width={size.width}
                          height={size.height}
                          sizes="(min-width: 1024px) 790px, 100vw"
                          className="h-auto w-full"
                          style={{ maxWidth }}
                        />
                        {imageMatch[1] && (
                          <figcaption className="text-sm text-ink-soft mt-3">{imageMatch[1]}</figcaption>
                        )}
                      </figure>
                    );
                  }

                  // H2 with anchor ID
                  if (line.startsWith('## ')) {
                    h2Count++;
                    const text = line.slice(3).trim();
                    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

                    // Insert mid-article CTA after the midpoint H2
                    const showMidCTA = !insertedMidCTA && h2Count > midpoint && midpoint > 0;
                    if (showMidCTA) insertedMidCTA = true;

                    return (
                      <div key={index}>
                        {showMidCTA && (
                          <div className="not-prose my-12 bg-primer p-6 sm:p-8">
                            <h3>Need Help With Your Painting Project?</h3>
                            <p className="mt-2 text-ink-soft text-base">
                              Paint-Techs LLC offers free estimates for all painting services in Jacksonville and Northeast Florida.
                            </p>
                            <div className="mt-5 flex flex-col sm:flex-row gap-3">
                              <PhoneLink location="body" className="btn btn-primary">
                                Call {BUSINESS_INFO.phone}
                              </PhoneLink>
                              <a
                                href={getWhatsAppLink('Hi! I found your blog post and would like a free painting quote.')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline"
                              >
                                WhatsApp Us
                              </a>
                            </div>
                          </div>
                        )}
                        <h2 id={id} className="scroll-mt-24">
                          {text}
                        </h2>
                      </div>
                    );
                  }

                  // H3
                  if (line.startsWith('### ')) {
                    return <h3 key={index}>{line.slice(4)}</h3>;
                  }

                  // Bold-only line
                  if (line.startsWith('**') && line.endsWith('**') && !line.includes('](')) {
                    return <p key={index} className="font-bold mt-6 mb-2">{line.slice(2, -2)}</p>;
                  }

                  // List items
                  if (line.startsWith('- ')) {
                    return (
                      <li key={index} className="ml-5 list-disc">
                        {renderInline(line.slice(2))}
                      </li>
                    );
                  }

                  // Horizontal rule (related services separator): whitespace only
                  if (line.trim() === '---') {
                    return <div key={index} aria-hidden className="h-6" />;
                  }

                  // Empty lines
                  if (line.trim() === '') return null;

                  // Paragraphs with inline markdown
                  return (
                    <p key={index}>
                      {renderInline(line)}
                    </p>
                  );
                })}
              </div>

              {/* FAQ accordion — renders from post.faqs and mirrors the FAQPage schema */}
              {post.faqs && post.faqs.length > 0 && (
                <div className="mt-16">
                  <h2 id="frequently-asked-questions" className="scroll-mt-24">
                    Frequently asked questions
                  </h2>
                  <FaqList
                    className="mt-6"
                    defaultOpen={-1}
                    faqs={post.faqs.map((faq) => ({ question: faq.question, answer: renderInline(faq.answer) }))}
                  />
                </div>
              )}

              {/* Tags */}
              <p className="mt-12 text-sm text-ink-soft">Tags: {post.tags.join(', ')}</p>

              {/* E-E-A-T: Author */}
              <div className="mt-12">
                <p className="font-bold">{post.author}</p>
                <p className="text-sm text-ink-soft">Paint-Techs LLC — Jacksonville, FL</p>
                <p className="mt-3 text-ink-soft max-w-[65ch]">
                  Expert painting advice from the Paint-Techs team. We&apos;re a licensed and insured painting contractor serving Jacksonville and Northeast Florida with {BUSINESS_INFO.aggregateRating.reviewCount} five-star Google reviews. Our team combines years of hands-on experience with knowledge of Florida&apos;s unique climate challenges.
                </p>
                <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  <Link href="/about" className="link">About Us</Link>
                  <Link href="/reviews" className="link">Read Reviews</Link>
                  <Link href="/contact" className="link">Contact</Link>
                </p>
              </div>
            </article>

            {/* Sidebar: table of contents */}
            {headings.length > 2 && (
              <aside className="lg:col-span-4 lg:pl-8 order-first lg:order-none">
                <div className="lg:sticky lg:top-24">
                  <h2 className="text-xl tracking-normal">In This Article</h2>
                  <nav className="mt-4">
                    <ul className="space-y-2.5">
                      {headings.map((heading) => (
                        <li key={heading.id}>
                          <a href={`#${heading.id}`} className="link font-normal text-base leading-snug">
                            {heading.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </aside>
            )}
          </div>
        </Container>
      </section>

      {/* Related Articles */}
      {recentPosts.length > 0 && (
        <section className="section bg-primer">
          <Container>
            <h2>Related Articles</h2>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {recentPosts.map((recentPost) => (
                <BlogPostTile key={recentPost.id} post={recentPost} showExcerpt={false} />
              ))}
            </div>
            <p className="mt-10">
              <Link href="/blog" className="link">
                All Articles
              </Link>
            </p>
          </Container>
        </section>
      )}

      <WhatsAppCTA />
    </>
  );
}

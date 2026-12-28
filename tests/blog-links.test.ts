import { describe, expect, it } from 'vitest';
import { PHONE_LINK_TARGET } from '@/components/tracking/PhoneLink';
import { blogPosts } from '@/data/blog-posts';
import { BUSINESS_INFO } from '@/lib/constants';

// Blog posts are markdown kept in a data file. A call link is written [words](phone) and
// the number itself is written with ${BUSINESS_INFO.phone}; the blog page turns both into
// phone links. These tests keep the posts to that.

const MARKDOWN_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

const texts = blogPosts.flatMap((post) => [
  { where: `${post.slug} content`, text: post.content },
  ...(post.faqs ?? []).map((faq, i) => ({ where: `${post.slug} faq ${i + 1}`, text: faq.answer })),
]);

const links = texts.flatMap(({ where, text }) =>
  [...text.matchAll(MARKDOWN_LINK)].map((match) => ({ where, words: match[1], target: match[2] })),
);

describe('links in blog posts', () => {
  it('finds the posts and their links', () => {
    expect(blogPosts.length).toBeGreaterThan(20);
    expect(links.length).toBeGreaterThan(100);
    expect(links.filter((link) => link.target === PHONE_LINK_TARGET).length).toBeGreaterThan(10);
  });

  it('point at a page, a web address or the phone marker, never at a tel: or mailto: address', () => {
    const odd = links.filter(
      ({ target }) => target !== PHONE_LINK_TARGET && !/^(\/|#|https?:\/\/)/.test(target),
    );
    expect(odd).toEqual([]);
  });

  it('show the phone number only on a link that calls it', () => {
    const wrong = links.filter(
      ({ words, target }) => words.includes(BUSINESS_INFO.phone) && target !== PHONE_LINK_TARGET,
    );
    expect(wrong).toEqual([]);
  });

  it('keep the number out of headings, which are not turned into links', () => {
    const headings = texts.flatMap(({ where, text }) =>
      text
        .split('\n')
        .filter((line) => line.startsWith('#') && line.includes(BUSINESS_INFO.phone))
        .map((line) => `${where}: ${line}`),
    );
    expect(headings).toEqual([]);
  });
});

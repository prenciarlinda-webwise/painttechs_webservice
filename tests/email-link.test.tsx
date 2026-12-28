import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import EmailLink, { EMAIL_HREF, mailtoHref } from '@/components/tracking/EmailLink';
import { BUSINESS_INFO } from '@/lib/constants';
import { TRACK_LOCATIONS } from '@/lib/tracking';

describe('EmailLink', () => {
  it('links to the business address', () => {
    expect(EMAIL_HREF).toBe(`mailto:${BUSINESS_INFO.email}`);
    expect(EMAIL_HREF).toMatch(/^mailto:[^\s@?]+@[^\s@?]+\.[a-z]{2,}$/i);
  });

  it.each([...TRACK_LOCATIONS])('renders the href and data-track-location="%s"', (location) => {
    const html = renderToStaticMarkup(<EmailLink location={location} />);
    expect(html).toBe(`<a href="${EMAIL_HREF}" data-track-location="${location}">${BUSINESS_INFO.email}</a>`);
  });

  it('adds a fixed subject line when one is given', () => {
    const html = renderToStaticMarkup(<EmailLink location="body" subject="Painting Quote Request" />);
    expect(html).toBe(
      `<a href="${EMAIL_HREF}?subject=Painting%20Quote%20Request" data-track-location="body">${BUSINESS_INFO.email}</a>`,
    );
  });

  it('keeps its own href and location whatever else is passed in', () => {
    const sneaky = { href: 'mailto:someone@example.com', 'data-track-location': 'nowhere' } as Record<string, string>;
    const html = renderToStaticMarkup(
      <EmailLink location="footer" className="link" {...sneaky}>
        Email Us
      </EmailLink>,
    );
    expect(html).toBe(`<a class="link" href="${EMAIL_HREF}" data-track-location="footer">Email Us</a>`);
  });

  it('carries no click handler: GTM reads the link itself', () => {
    expect(renderToStaticMarkup(<EmailLink location="footer" />)).not.toMatch(/onclick/i);
  });
});

describe('mailtoHref', () => {
  it.each(['', 'info', 'info@', '@example.com', 'info@example', 'info @example.com', 'a@example.com, b@example.com'])(
    'rejects %j',
    (bad) => {
      expect(() => mailtoHref(bad)).toThrow(/not an email address/);
    },
  );

  it('escapes the subject', () => {
    expect(mailtoHref('a@example.com', 'Quote & price?')).toBe('mailto:a@example.com?subject=Quote%20%26%20price%3F');
  });
});

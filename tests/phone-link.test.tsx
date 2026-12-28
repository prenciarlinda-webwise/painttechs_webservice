import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import PhoneLink, { LINK_AS_TEXT, linkPhones, PHONE_HREF, telHref } from '@/components/tracking/PhoneLink';
import { BUSINESS_INFO } from '@/lib/constants';
import { TRACK_LOCATIONS } from '@/lib/tracking';

const E164_HREF = /^tel:\+[1-9]\d{6,14}$/;

describe('PhoneLink', () => {
  it('links to the business number in E.164 format', () => {
    expect(PHONE_HREF).toMatch(E164_HREF);
    expect(PHONE_HREF).toBe(`tel:${BUSINESS_INFO.phoneRaw}`);
  });

  it('shows the same number it dials', () => {
    const shown = BUSINESS_INFO.phone.replace(/\D/g, '');
    expect(PHONE_HREF.endsWith(shown)).toBe(true);
  });

  it.each([...TRACK_LOCATIONS])('renders the href and data-track-location="%s"', (location) => {
    const html = renderToStaticMarkup(<PhoneLink location={location} />);
    expect(html).toBe(`<a href="${PHONE_HREF}" data-track-location="${location}">${BUSINESS_INFO.phone}</a>`);
  });

  it('keeps its own href and location whatever else is passed in', () => {
    const sneaky = { href: 'tel:123', 'data-track-location': 'nowhere' } as Record<string, string>;
    const html = renderToStaticMarkup(
      <PhoneLink location="sticky" className="btn" {...sneaky}>
        Call Now
      </PhoneLink>,
    );
    expect(html).toBe(`<a class="btn" href="${PHONE_HREF}" data-track-location="sticky">Call Now</a>`);
  });

  it('carries no click handler: GTM reads the link itself', () => {
    expect(renderToStaticMarkup(<PhoneLink location="footer" />)).not.toMatch(/onclick/i);
  });
});

describe('telHref', () => {
  it.each(['9045550123', '(904) 555-0123', '+1 904 555 0123', '+0123456789', '19045550123', '', '+1-904-555-0123'])(
    'rejects %j',
    (bad) => {
      expect(() => telHref(bad)).toThrow(/E\.164/);
    },
  );
});

describe('linkPhones', () => {
  const link = `<a class="${LINK_AS_TEXT}" href="${PHONE_HREF}" data-track-location="body">${BUSINESS_INFO.phone}</a>`;

  it('turns every number in a sentence into a PhoneLink', () => {
    const text = `Call ${BUSINESS_INFO.phone} now, or text ${BUSINESS_INFO.phone} later.`;
    const html = renderToStaticMarkup(<p>{linkPhones(text)}</p>);
    expect(html).toBe(`<p>Call ${link} now, or text ${link} later.</p>`);
  });

  it('links a number at the very start or end of the text', () => {
    expect(renderToStaticMarkup(<p>{linkPhones(BUSINESS_INFO.phone)}</p>)).toBe(`<p>${link}</p>`);
  });

  it('uses the location it is given', () => {
    const html = renderToStaticMarkup(<p>{linkPhones(`Call ${BUSINESS_INFO.phone}`, 'form')}</p>);
    expect(html).toContain('data-track-location="form"');
  });

  it('returns text without a number unchanged', () => {
    expect(linkPhones('No number here.')).toBe('No number here.');
  });
});

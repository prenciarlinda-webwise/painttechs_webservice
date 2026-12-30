import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import WhatsAppLink, { WHATSAPP_HREF, whatsappHref } from '@/components/tracking/WhatsAppLink';
import { BUSINESS_INFO, WHATSAPP_MESSAGE } from '@/lib/constants';
import { TRACK_LOCATIONS } from '@/lib/tracking';

const CHAT = `https://wa.me/${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}`;

describe('WhatsAppLink', () => {
  it('links to the business chat, digits only, with the general message', () => {
    expect(WHATSAPP_HREF).toMatch(/^https:\/\/wa\.me\/[1-9]\d{6,14}\?text=[^\s&]+$/);
    expect(WHATSAPP_HREF).toBe(`${CHAT}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`);
  });

  it.each([...TRACK_LOCATIONS])('renders the href and data-track-location="%s"', (location) => {
    const html = renderToStaticMarkup(<WhatsAppLink location={location} message="Hello">Chat</WhatsAppLink>);
    expect(html).toBe(
      `<a href="${CHAT}?text=Hello" target="_blank" rel="noopener noreferrer" data-track-location="${location}">Chat</a>`,
    );
  });

  it('keeps its own href and location whatever else is passed in', () => {
    const sneaky = { href: 'https://example.com', 'data-track-location': 'nowhere' } as Record<string, string>;
    const html = renderToStaticMarkup(<WhatsAppLink location="sticky" message="Hello" {...sneaky}>Chat</WhatsAppLink>);
    expect(html).toContain(`href="${CHAT}?text=Hello"`);
    expect(html).toContain('data-track-location="sticky"');
    expect(html).not.toMatch(/example\.com|nowhere|onclick/);
  });
});

describe('whatsappHref', () => {
  it('escapes the message, so nothing in it can add to the address', () => {
    const message = 'Rooms: 2 & hall?\nBudget #1 = 50%';
    const href = whatsappHref('+19045550123', message);
    expect(new URL(href).searchParams.get('text')).toBe(message);
    expect([...new URL(href).searchParams.keys()]).toEqual(['text']);
    expect(new URL(href).hash).toBe('');
  });

  it.each(['9045550123', '(904) 555-0123', '19045550123', '', '+0123456789'])('rejects %j', (bad) => {
    expect(() => whatsappHref(bad)).toThrow(/E\.164/);
  });
});

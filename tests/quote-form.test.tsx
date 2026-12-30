// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import QuickQuoteForm from '@/components/features/QuickQuoteForm';
import QuoteFormButton, { QuoteFormTrigger } from '@/components/features/QuoteFormButton';
import { PHONE_HREF } from '@/components/tracking/PhoneLink';
import { BUSINESS_INFO } from '@/lib/constants';

// The one lead form of the site. It posts nothing to a server and is not a form lead: once
// it is filled in, its button is a real WhatsApp link that GTM counts as a WhatsApp click.
// So the form itself must push nothing, open nothing by script and never claim it was sent.

const TYPED = {
  name: 'Testy McTestface',
  phone: '555-010-9999',
  email: 'testy@example.com',
  project: 'Two bedrooms & the hallway ceiling?',
};
const SERVICE = 'Interior Painting';
const SEND = 'Send my request on WhatsApp';
const PRESS_SEND = /press send in whatsapp/i;
const CHAT = `https://wa.me/${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}?text=`;

const win = window as unknown as { dataLayer?: unknown[] };
let openMock: ReturnType<typeof vi.fn>;
let fetchMock: ReturnType<typeof vi.fn>;
// The href of every link a click reached with nobody having cancelled it, which is where a
// browser would have gone. Leaving the page is then stopped, since jsdom cannot.
let followed: string[];
const follow = (e: MouseEvent) => {
  const link = (e.target as Element).closest('a');
  if (link && !e.defaultPrevented) followed.push(link.href);
  if (link) e.preventDefault();
};

beforeEach(() => {
  win.dataLayer = [];
  openMock = vi.fn();
  vi.stubGlobal('open', openMock);
  fetchMock = vi.fn();
  vi.stubGlobal('fetch', fetchMock);
  followed = [];
  window.addEventListener('click', follow);
});
afterEach(() => {
  // Whatever a test did, nothing was pushed, posted or opened by script.
  const pushed = win.dataLayer;
  window.removeEventListener('click', follow);
  cleanup();
  vi.unstubAllGlobals();
  delete win.dataLayer;
  expect(pushed).toStrictEqual([]);
  expect(openMock).not.toHaveBeenCalled();
  expect(fetchMock).not.toHaveBeenCalled();
});

const field = (form: HTMLFormElement, name: string) => form.querySelector<HTMLInputElement>(`[name="${name}"]`)!;
const type = (form: HTMLFormElement, name: string, value: string) =>
  fireEvent.change(field(form, name), { target: { value } });

function fill(form: HTMLFormElement) {
  for (const [name, value] of Object.entries(TYPED)) type(form, name, value);
  type(form, 'serviceType', SERVICE);
}
const mount = () =>
  render(<QuickQuoteForm locationName="Nocatee" promoTag="nocatee-hero" />).container.querySelector('form')!;
const link = (form: HTMLFormElement) => form.querySelector<HTMLAnchorElement>('a[href*="wa.me"]');
const button = (form: HTMLFormElement) => form.querySelector<HTMLButtonElement>('button[type="submit"]');
const messageOf = (form: HTMLFormElement) => new URL(link(form)!.href).searchParams.get('text')!;

describe('quote form', () => {
  it('offers a filled-in form as a WhatsApp link, tagged as the form', () => {
    const form = mount();
    fill(form);
    expect(link(form)!.textContent).toBe(SEND);
    expect(link(form)!.href.startsWith(CHAT)).toBe(true);
    expect(link(form)!.getAttribute('data-track-location')).toBe('form');
    expect(link(form)!.target).toBe('_blank');
    expect(button(form)).toBeNull();
  });

  it('writes everything the visitor typed, the page path and the button into the message', () => {
    window.history.replaceState(null, '', '/nocatee-house-painters?utm_source=test&gclid=abc');
    try {
      const form = mount();
      fill(form);
      const message = messageOf(form);
      for (const value of [...Object.values(TYPED), SERVICE, 'Nocatee', 'nocatee-hero', '/nocatee-house-painters']) {
        expect(message).toContain(value);
      }
      // The path only: no query, so no campaign or click ID.
      expect(message).not.toMatch(/utm_|gclid/);
    } finally {
      window.history.replaceState(null, '', '/');
    }
  });

  it.each(['name', 'phone', 'serviceType'])('has no link to press while %s is empty', (name) => {
    const form = mount();
    fill(form);
    type(form, name, '');
    expect(link(form)).toBeNull();
    // Pressing the button runs the browser's checks, which stop the form.
    fireEvent.click(button(form)!);
    form.requestSubmit();
    expect(form.checkValidity()).toBe(false);
    expect(link(form)).toBeNull();
    expect(screen.queryByText(PRESS_SEND)).toBeNull();
  });

  it('has no link while the email address is not one', () => {
    const form = mount();
    fill(form);
    type(form, 'email', 'not an address');
    expect(link(form)).toBeNull();
  });

  it('keeps the message up to date with later changes', () => {
    const form = mount();
    fill(form);
    type(form, 'project', 'Only the fence');
    expect(messageOf(form)).toContain('Only the fence');
    expect(messageOf(form)).not.toContain(TYPED.project);
  });

  it('completes through the click on the link itself, which no code cancels', () => {
    const form = mount();
    fill(form);
    const href = link(form)!.href;
    fireEvent.click(link(form)!);
    expect(followed).toEqual([href]);
  });

  it('says what is left to do in WhatsApp, and never that the request was sent', () => {
    const form = mount();
    fill(form);
    expect(screen.queryByText(PRESS_SEND)).toBeNull();
    fireEvent.click(link(form)!);
    expect(screen.getByText(/one more tap: press send in whatsapp/i)).toBeTruthy();
    expect(form.textContent).not.toMatch(/thank|received|\bsent\b|success/i);
    // The link stays, for a visitor whose tab was closed.
    expect(link(form)).not.toBeNull();
    const call = screen.getByText(/or call now/i).closest('a')!;
    expect(call.getAttribute('href')).toBe(PHONE_HREF);
    expect(call.getAttribute('data-track-location')).toBe('form');
  });

  it('moves Enter in a field to the link instead of opening anything', () => {
    const form = mount();
    fill(form);
    fireEvent.keyDown(field(form, 'name'), { key: 'Enter' });
    expect(document.activeElement).toBe(link(form));
    expect(followed).toEqual([]);
  });

  // A browser can fill the fields in without telling the page. The button is then still
  // there; pressing it draws the link and gives it the focus.
  it('draws the link when a valid form is submitted without the page having noticed', () => {
    const form = mount();
    for (const [name, value] of Object.entries({ ...TYPED, serviceType: SERVICE })) field(form, name).value = value;
    expect(link(form)).toBeNull();
    fireEvent.click(button(form)!);
    expect(messageOf(form)).toContain(TYPED.name);
    expect(document.activeElement).toBe(link(form));
    expect(followed).toEqual([]);
    expect(screen.queryByText(PRESS_SEND)).toBeNull();
  });
});

// Every "Get Free Quote" button on the site opens the same form in a dialog.
describe.each([
  {
    label: 'QuoteFormButton',
    open: () => render(<QuoteFormButton promoTag="hero">Get Free Quote</QuoteFormButton>),
  },
  {
    label: 'QuoteFormTrigger',
    open: () => render(<QuoteFormTrigger promoTag="footer">Get Free Quote</QuoteFormTrigger>),
  },
])('quote form in the dialog opened by $label', ({ open }) => {
  it('hands off through the link, and pushes nothing when opened, used or closed', () => {
    open();
    fireEvent.click(screen.getByText('Get Free Quote'));
    const form = screen.getByRole('dialog').querySelector('form')!;
    fill(form);
    const href = link(form)!.href;
    fireEvent.click(link(form)!);
    expect(followed).toEqual([href]);
    fireEvent.click(screen.getByLabelText('Close quote form'));
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

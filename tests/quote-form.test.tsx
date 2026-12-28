// @vitest-environment jsdom
import type { EventEmitter } from 'node:events';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import QuickQuoteForm from '@/components/features/QuickQuoteForm';
import QuoteFormButton, { QuoteFormTrigger } from '@/components/features/QuoteFormButton';
import { PHONE_HREF } from '@/components/tracking/PhoneLink';

// The one lead form of the site. It posts nothing to a server: submitting it opens WhatsApp
// with the request written out, and that hand-off is the lead.

const TYPED = {
  name: 'Testy McTestface',
  phone: '555-010-9999',
  email: 'testy@example.com',
  project: 'Two bedrooms and the hallway ceiling',
};
const SERVICE = 'Interior Painting';
const EXPECTED = { event: 'form_success', form_name: 'whatsapp', lead_type: 'form' };
const HANDED_OFF = /press send in whatsapp/i;

type Win = { dataLayer?: unknown[] };
const win = window as unknown as Win;
const layer = () => win.dataLayer ?? [];

let openMock: ReturnType<typeof vi.fn>;
let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  win.dataLayer = [];
  // jsdom cannot open a tab. A stand-in for the new tab is returned, as a browser would.
  openMock = vi.fn(() => ({ opener: window }));
  vi.stubGlobal('open', openMock);
  fetchMock = vi.fn();
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  delete win.dataLayer;
});

function fill(form: HTMLFormElement) {
  for (const [field, value] of Object.entries(TYPED)) {
    fireEvent.change(form.querySelector(`[name="${field}"]`)!, { target: { value } });
  }
  fireEvent.change(form.querySelector('[name="serviceType"]')!, { target: { value: SERVICE } });
}

function mountFilled() {
  const form = render(<QuickQuoteForm locationName="Nocatee" promoTag="nocatee-hero" />).container.querySelector('form')!;
  fill(form);
  return form;
}

const openedLink = () => String(openMock.mock.calls[0][0]);

describe('quote form', () => {
  it('pushes exactly one form_success with form_name whatsapp at the hand-off', async () => {
    const form = mountFilled();
    expect(layer()).toStrictEqual([]);
    fireEvent.submit(form);
    await screen.findByText(HANDED_OFF);
    expect(openMock).toHaveBeenCalledTimes(1);
    expect(openedLink()).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
    expect(openMock.mock.calls[0][1]).toBe('_blank');
    expect(layer()).toStrictEqual([EXPECTED]);
  });

  it('records the lead before the chat is opened', () => {
    let pushedWhenOpened = -1;
    openMock.mockImplementation(() => {
      pushedWhenOpened = layer().length;
      return { opener: window };
    });
    fireEvent.submit(mountFilled());
    expect(pushedWhenOpened).toBe(1);
  });

  it('pushes nothing while the visitor only looks, types or focuses', () => {
    const form = mountFilled();
    fireEvent.focus(form.querySelector('[name="name"]')!);
    fireEvent.blur(form.querySelector('[name="name"]')!);
    fireEvent.click(form.querySelector('[name="project"]')!);
    expect(layer()).toStrictEqual([]);
    expect(openMock).not.toHaveBeenCalled();
  });

  it('pushes nothing when a required field is empty and the browser refuses the submit', () => {
    const form = render(<QuickQuoteForm locationName="Nocatee" />).container.querySelector('form')!;
    fireEvent.change(form.querySelector('[name="name"]')!, { target: { value: TYPED.name } });
    // Phone and service are still empty. Both real ways to submit run the browser's checks.
    form.requestSubmit();
    fireEvent.click(form.querySelector('button[type="submit"]')!);
    expect(form.checkValidity()).toBe(false);
    expect(layer()).toStrictEqual([]);
    expect(openMock).not.toHaveBeenCalled();
    expect(screen.queryByText(HANDED_OFF)).toBeNull();
  });

  it('opens one chat and counts once when submitted twice in a row', async () => {
    const form = mountFilled();
    // Two submit events before React has drawn the hand-off state, then a late third.
    const submit = () => form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    submit();
    submit();
    await screen.findByText(HANDED_OFF);
    fireEvent.submit(form);
    expect(openMock).toHaveBeenCalledTimes(1);
    expect(layer()).toStrictEqual([EXPECTED]);
  });

  it('does not count again when the visitor opens WhatsApp a second time or calls', async () => {
    // The links are real; only leaving the page is stopped here.
    const stay = (e: Event) => e.preventDefault();
    document.addEventListener('click', stay);
    try {
      fireEvent.submit(mountFilled());
      const again = (await screen.findByText('Open WhatsApp again')).closest('a')!;
      expect(again.getAttribute('href')).toBe(openedLink());
      fireEvent.click(again);
      fireEvent.click(again);
      fireEvent.click(screen.getByText(/or call now/i).closest('a')!);
      expect(layer()).toStrictEqual([EXPECTED]);
    } finally {
      document.removeEventListener('click', stay);
    }
  });

  it('counts the hand-off when the browser refuses a new tab and WhatsApp takes over this one', async () => {
    // jsdom cannot leave the page either: a moment later it reports the attempt on its own
    // console as "Not implemented: navigation", which is how the attempt is seen here.
    const { virtualConsole } = (globalThis as unknown as { jsdom: { virtualConsole: EventEmitter } }).jsdom;
    const usual = virtualConsole.listeners('jsdomError') as ((error: Error) => void)[];
    const reported: string[] = [];
    virtualConsole.removeAllListeners('jsdomError');
    virtualConsole.on('jsdomError', (error: Error) => reported.push(error.message));
    try {
      openMock.mockReturnValue(null);
      fireEvent.submit(mountFilled());
      await screen.findByText(HANDED_OFF);
      expect(openMock).toHaveBeenCalledTimes(1);
      expect(layer()).toStrictEqual([EXPECTED]);
      await vi.waitFor(() => expect(reported.join(' ')).toMatch(/navigation/i));
      expect(layer()).toStrictEqual([EXPECTED]);
    } finally {
      virtualConsole.removeAllListeners('jsdomError');
      for (const listener of usual) virtualConsole.on('jsdomError', listener);
    }
  });

  it('still hands off to WhatsApp when the dataLayer is blocked', async () => {
    win.dataLayer = { push: () => { throw new Error('blocked'); } } as unknown as unknown[];
    fireEvent.submit(mountFilled());
    await screen.findByText(HANDED_OFF);
    expect(openMock).toHaveBeenCalledTimes(1);
  });

  it('puts what the visitor typed into the WhatsApp message and none of it into the dataLayer', async () => {
    fireEvent.submit(mountFilled());
    await screen.findByText(HANDED_OFF);
    const message = decodeURIComponent(openedLink().split('?text=')[1]);
    for (const value of [...Object.values(TYPED), SERVICE, 'Nocatee', 'nocatee-hero']) {
      expect(message).toContain(value);
    }
    const pushed = JSON.stringify(layer());
    for (const value of [...Object.values(TYPED), SERVICE, 'Nocatee', 'nocatee-hero', 'wa.me', window.location.pathname + '?']) {
      expect(pushed).not.toContain(value);
    }
    expect(Object.keys(layer()[0] as object).sort()).toEqual(['event', 'form_name', 'lead_type']);
  });

  it('posts nothing to a server', async () => {
    fireEvent.submit(mountFilled());
    await screen.findByText(HANDED_OFF);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('shows the phone number in the hand-off state as a tracked link inside the form', async () => {
    fireEvent.submit(mountFilled());
    const call = (await screen.findByText(/or call now/i)).closest('a')!;
    expect(call.getAttribute('href')).toBe(PHONE_HREF);
    expect(call.getAttribute('data-track-location')).toBe('form');
  });

  it('counts each form on the page separately, once each', async () => {
    const first = render(<QuickQuoteForm locationName="Nocatee" />).container.querySelector('form')!;
    const second = render(<QuickQuoteForm locationName="Yulee" />).container.querySelector('form')!;
    fill(first);
    fill(second);
    fireEvent.submit(first);
    fireEvent.submit(first);
    expect(layer()).toStrictEqual([EXPECTED]);
    fireEvent.submit(second);
    expect(layer()).toStrictEqual([EXPECTED, EXPECTED]);
    expect(openMock).toHaveBeenCalledTimes(2);
  });
});

// Every "Get Free Quote" button on the site opens the same form in a dialog.
describe.each([
  {
    label: 'QuoteFormButton',
    mount: () => render(<QuoteFormButton promoTag="hero">Get Free Quote</QuoteFormButton>),
  },
  {
    label: 'QuoteFormTrigger',
    mount: () => render(<QuoteFormTrigger promoTag="footer">Get Free Quote</QuoteFormTrigger>),
  },
])('quote form in the dialog opened by $label', ({ mount }) => {
  const openDialog = () => {
    mount();
    fireEvent.click(screen.getByText('Get Free Quote'));
    return screen.getByRole('dialog').querySelector('form')!;
  };

  it('pushes nothing when the dialog is opened or closed', () => {
    openDialog();
    expect(layer()).toStrictEqual([]);
    fireEvent.click(screen.getByLabelText('Close quote form'));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(layer()).toStrictEqual([]);
    expect(openMock).not.toHaveBeenCalled();
  });

  it('pushes exactly one form_success at the hand-off', async () => {
    const form = openDialog();
    fill(form);
    fireEvent.submit(form);
    fireEvent.submit(form);
    await screen.findByText(HANDED_OFF);
    expect(openMock).toHaveBeenCalledTimes(1);
    expect(layer()).toStrictEqual([EXPECTED]);
  });
});

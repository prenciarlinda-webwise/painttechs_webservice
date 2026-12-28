// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { StrictMode } from 'react';
import PageContext from '@/components/tracking/PageContext';

let pathname = '/';
vi.mock('next/navigation', () => ({ usePathname: () => pathname }));

type Win = { dataLayer?: unknown[] };
const win = window as unknown as Win;

beforeEach(() => {
  win.dataLayer = [];
  pathname = '/';
});
afterEach(() => {
  cleanup();
  delete win.dataLayer;
});

describe('PageContext', () => {
  it('pushes page_context once on the first load', () => {
    render(<PageContext />);
    expect(win.dataLayer).toStrictEqual([{ event: 'page_context', page_type: 'home' }]);
  });

  it('pushes again after each client-side route change, and only then', () => {
    const view = render(<PageContext />);
    pathname = '/interior-painting';
    view.rerender(<PageContext />);
    view.rerender(<PageContext />);
    pathname = '/nocatee-house-painters';
    view.rerender(<PageContext />);
    pathname = '/residential-exterior-painting-jacksonville';
    view.rerender(<PageContext />);
    pathname = '/contact';
    view.rerender(<PageContext />);
    expect(win.dataLayer).toStrictEqual([
      { event: 'page_context', page_type: 'home' },
      { event: 'page_context', page_type: 'service' },
      { event: 'page_context', page_type: 'location' },
      { event: 'page_context', page_type: 'service_location' },
      { event: 'page_context', page_type: 'contact' },
    ]);
  });

  it('pushes once per page even when React runs effects twice', () => {
    render(
      <StrictMode>
        <PageContext />
      </StrictMode>,
    );
    expect(win.dataLayer).toStrictEqual([{ event: 'page_context', page_type: 'home' }]);
  });
});

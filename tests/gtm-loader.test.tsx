import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import type { ReactNode } from 'react';

// next/script injects the snippet in the browser. Here it is drawn as a plain <script>, so
// the test can read what would run.
vi.mock('next/script', () => ({
  default: ({ id, children }: { id: string; children: string }) => (
    <script id={id} dangerouslySetInnerHTML={{ __html: children }} />
  ),
}));
// The root layout's other parts are not under test.
vi.mock('next/font/google', () => ({ Archivo: () => ({ variable: 'font-archivo' }) }));
vi.mock('next/navigation', () => ({ usePathname: () => '/' }));
vi.mock('@/app/globals.css', () => ({}));
vi.mock('@/components/layout/Header', () => ({ default: () => <header /> }));
vi.mock('@/components/layout/Footer', () => ({ default: () => <footer /> }));
vi.mock('@/components/features/WhatsAppButton', () => ({ default: () => null }));

const ID = 'GTM-AB12CD3';

// The loader reads the variable once, when its module loads.
async function loader(value: string | undefined) {
  vi.resetModules();
  vi.stubEnv('NEXT_PUBLIC_GTM_ID', value);
  return import('@/components/tracking/GoogleTagManager');
}

async function layout(value: string | undefined, children: ReactNode = <p>page</p>) {
  vi.resetModules();
  vi.stubEnv('NEXT_PUBLIC_GTM_ID', value);
  const { default: RootLayout } = await import('@/app/layout');
  return renderToStaticMarkup(<RootLayout>{children}</RootLayout>);
}

afterEach(() => vi.unstubAllEnvs());

describe('GoogleTagManager', () => {
  it('loads the container named by NEXT_PUBLIC_GTM_ID', async () => {
    const { GoogleTagManager } = await loader(ID);
    const html = renderToStaticMarkup(<GoogleTagManager />);
    expect(html).toContain(`'dataLayer','${ID}'`);
    expect(html).toContain('https://www.googletagmanager.com/gtm.js?id=');
    expect(html.match(/GTM-[A-Z0-9]+/g)).toEqual([ID]);
  });

  it('creates the dataLayer before it asks for the container', async () => {
    const { GoogleTagManager } = await loader(ID);
    const html = renderToStaticMarkup(<GoogleTagManager />);
    const created = html.indexOf('w[l]=w[l]||[]');
    expect(created).toBeGreaterThan(-1);
    expect(created).toBeLessThan(html.indexOf('googletagmanager.com/gtm.js'));
  });

  it('gives the no-script iframe the same container', async () => {
    const { GoogleTagManagerNoScript } = await loader(ID);
    const html = renderToStaticMarkup(<GoogleTagManagerNoScript />);
    expect(html).toMatch(new RegExp(`^<noscript><iframe src="https://www\\.googletagmanager\\.com/ns\\.html\\?id=${ID}"`));
  });

  it.each([
    ['is not set', undefined],
    ['is empty', ''],
    ['is the template placeholder', 'GTM-XXXXXXX'],
    ['is a GA4 measurement ID', 'G-AB12CD34EF'],
    ['is lower case', 'gtm-ab12cd3'],
  ])('loads nothing, and no other container, when the variable %s', async (_label, value) => {
    const { GoogleTagManager, GoogleTagManagerNoScript } = await loader(value);
    expect(renderToStaticMarkup(<GoogleTagManager />)).toBe('');
    expect(renderToStaticMarkup(<GoogleTagManagerNoScript />)).toBe('');
  });
});

describe('root layout', () => {
  it('renders the no-script iframe first in <body>, and the container once', async () => {
    const html = await layout(ID);
    expect(html).toMatch(
      new RegExp(`<body[^>]*><noscript><iframe src="https://www\\.googletagmanager\\.com/ns\\.html\\?id=${ID}"`),
    );
    expect(html.match(/googletagmanager\.com\/gtm\.js/g)).toHaveLength(1);
    expect(html.match(/googletagmanager\.com\/ns\.html/g)).toHaveLength(1);
    expect([...new Set(html.match(/GTM-[A-Z0-9]+/g))]).toEqual([ID]);
  });

  it('keeps the loader out of <head> and after the no-script iframe', async () => {
    const html = await layout(ID);
    const head = html.slice(0, html.indexOf('</head>'));
    expect(head).not.toContain('googletagmanager');
    expect(html.indexOf('ns.html')).toBeLessThan(html.indexOf('gtm.js'));
  });

  it('loads no tag at all without the variable', async () => {
    const html = await layout(undefined);
    expect(html).not.toMatch(/googletagmanager|gtag|GTM-/);
    expect(html).toContain('<p>page</p>');
  });
});

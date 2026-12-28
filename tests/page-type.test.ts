import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import sitemap from '@/app/sitemap';
import { servicesData } from '@/data/services';
import { locationsData } from '@/data/locations';
import { pageTypeForPath, ROUTE_PAGE_TYPES } from '@/lib/pageType';
import { PAGE_TYPES } from '@/lib/tracking';

const APP_DIR = path.resolve(import.meta.dirname, '../src/app');

// Every page.tsx under src/app/, as the route it serves: route groups such as (site) dropped.
function appRoutes(dir = APP_DIR, segments: string[] = []): string[] {
  const routes: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      const isGroup = entry.name.startsWith('(');
      routes.push(...appRoutes(path.join(dir, entry.name), isGroup ? segments : [...segments, entry.name]));
    } else if (/^page\.(tsx|ts|jsx|js)$/.test(entry.name)) {
      routes.push('/' + segments.join('/'));
    }
  }
  return routes;
}

describe('route to page_type mapping', () => {
  const routes = appRoutes();

  it('finds the pages', () => {
    expect(routes.length).toBeGreaterThan(20);
    expect(routes).toContain('/');
    expect(routes).toContain('/[location]');
    expect(routes).toContain('/blog/[slug]');
  });

  it('has an entry for every page under src/app/', () => {
    const unmapped = routes.filter((route) => !(route in ROUTE_PAGE_TYPES));
    expect(unmapped, 'add these routes to ROUTE_PAGE_TYPES in src/lib/pageType.ts').toEqual([]);
  });

  it('has no entry for a page that no longer exists', () => {
    const stale = Object.keys(ROUTE_PAGE_TYPES).filter((route) => !routes.includes(route));
    expect(stale, 'remove these routes from ROUTE_PAGE_TYPES in src/lib/pageType.ts').toEqual([]);
  });

  it('maps every route to a value of the page_type enum', () => {
    for (const [route, pageType] of Object.entries(ROUTE_PAGE_TYPES)) {
      expect(PAGE_TYPES, route).toContain(pageType);
    }
  });
});

describe('pageTypeForPath', () => {
  it.each([
    ['/', 'home'],
    ['/about', 'about'],
    ['/contact', 'contact'],
    ['/blog', 'blog'],
    ['/blog/house-painting-cost', 'blog'],
    ['/services', 'service'],
    ['/interior-painting', 'service'],
    ['/exterior-painting', 'service'],
    ['/cabinet-painting', 'service'],
    ['/commercial-painting', 'service'],
    ['/pool-deck-painting-staining', 'service'],
    ['/jacksonville-house-painters', 'location'],
    ['/ponte-vedra-beach-house-painters', 'location'],
    ['/areas-we-serve', 'location'],
    ['/residential-exterior-painting-jacksonville', 'service_location'],
    ['/cabinet-refinishing-nocatee', 'other'],
    ['/commercial-retail-renovation', 'other'],
    ['/gallery', 'other'],
    ['/gallery/interior', 'other'],
    ['/faq', 'other'],
    ['/reviews', 'other'],
    ['/sitemap-page', 'other'],
    ['/ai', 'other'],
    ['/interior-painting/', 'service'],
    ['/interior-painting?utm_source=google', 'service'],
    ['/contact#quote', 'contact'],
    ['/a/b/c', 'other'],
    ['/gallery/unknown', 'other'],
  ])('%s is %s', (pathname, expected) => {
    expect(pageTypeForPath(pathname)).toBe(expected);
  });

  it('prefers a fixed route over the town route with the same shape', () => {
    expect(pageTypeForPath('/blog')).toBe('blog');
    expect(pageTypeForPath('/contact')).toBe('contact');
    expect(pageTypeForPath('/services')).toBe('service');
  });

  it('resolves every URL in the sitemap to a value of the enum', () => {
    const urls = sitemap().map((entry) => new URL(entry.url).pathname);
    expect(urls.length).toBeGreaterThan(50);
    for (const pathname of urls) {
      expect(PAGE_TYPES, pathname).toContain(pageTypeForPath(pathname));
    }
  });

  // Service and town pages are the pages that earn leads: none may fall through to 'other'.
  it('maps every service page to service', () => {
    expect(servicesData.length).toBeGreaterThan(3);
    for (const service of servicesData) {
      expect(pageTypeForPath(`/${service.slug}`), service.slug).toBe('service');
    }
  });

  it('maps every town page to location', () => {
    expect(locationsData.length).toBeGreaterThan(5);
    for (const town of locationsData) {
      expect(pageTypeForPath(`/${town.slug}-house-painters`), town.slug).toBe('location');
    }
  });

  it('maps every blog URL in the sitemap to blog', () => {
    const posts = sitemap()
      .map((entry) => new URL(entry.url).pathname)
      .filter((pathname) => pathname.startsWith('/blog/'));
    expect(posts.length).toBeGreaterThan(10);
    for (const pathname of posts) expect(pageTypeForPath(pathname), pathname).toBe('blog');
  });
});

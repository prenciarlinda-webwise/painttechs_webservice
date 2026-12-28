import type { PageType } from '@/lib/tracking';

// The one mapping from a route to its page_type. Each entry is a route as it is defined
// under src/app/ (dynamic segments in square brackets). A new page.tsx needs a line here:
// tests/page-type.test.ts fails until it has one.
//
// The redirects in next.config.ts (/services/..., /locations/..., /areas/...,
// /painting-services/...) never render a page, so they have no entry.
export const ROUTE_PAGE_TYPES = {
  '/': 'home',
  // Town pages: /{town}-house-painters.
  '/[location]': 'location',
  '/about': 'about',
  '/ai': 'other',
  // The index of the towns served.
  '/areas-we-serve': 'location',
  '/blog': 'blog',
  '/blog/[slug]': 'blog',
  '/cabinet-painting': 'service',
  // Before-and-after project page.
  '/cabinet-refinishing-nocatee': 'other',
  '/commercial-painting': 'service',
  // Before-and-after project page.
  '/commercial-retail-renovation': 'other',
  '/contact': 'contact',
  '/exterior-painting': 'service',
  '/faq': 'other',
  '/gallery': 'other',
  '/gallery/cabinet': 'other',
  '/gallery/exterior': 'other',
  '/gallery/interior': 'other',
  '/interior-painting': 'service',
  '/pool-deck-painting-staining': 'service',
  // One service in one town, with its own pricing and questions.
  '/residential-exterior-painting-jacksonville': 'service_location',
  '/reviews': 'other',
  // The index of the services.
  '/services': 'service',
  '/sitemap-page': 'other',
} as const satisfies Record<string, PageType>;

type Route = keyof typeof ROUTE_PAGE_TYPES;

const ROUTES = (Object.keys(ROUTE_PAGE_TYPES) as Route[]).map((route) => ({
  route,
  segments: route.split('/').filter(Boolean),
}));

const isDynamic = (segment: string) => segment.startsWith('[');

// Resolves a URL path the way the router does: same number of segments, and a fixed
// segment wins over a dynamic one. A path no route matches (a 404) is 'other'.
export function pageTypeForPath(pathname: string): PageType {
  const parts = pathname.split(/[?#]/)[0].split('/').filter(Boolean);
  let best: { route: Route; fixed: number } | null = null;
  for (const { route, segments } of ROUTES) {
    if (segments.length !== parts.length) continue;
    if (!segments.every((segment, i) => isDynamic(segment) || segment === parts[i])) continue;
    const fixed = segments.filter((segment) => !isDynamic(segment)).length;
    if (!best || fixed > best.fixed) best = { route, fixed };
  }
  return best ? ROUTE_PAGE_TYPES[best.route] : 'other';
}

'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { pageTypeForPath } from '@/lib/pageType';
import { trackPageContext } from '@/lib/tracking';

// Renders nothing. Tells GTM what kind of page this is on the first load and again after
// every client-side route change, before a visitor can submit a form. Mounted once in the
// root layout, ahead of the GTM loader.
export default function PageContext() {
  const pathname = usePathname();
  const last = useRef<string | null>(null);

  useEffect(() => {
    if (last.current === pathname) return;
    last.current = pathname;
    trackPageContext(pageTypeForPath(pathname));
  }, [pathname]);

  return null;
}

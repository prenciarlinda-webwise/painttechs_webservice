import { afterEach, describe, expect, it, vi } from 'vitest';
import { assertGtmId, isValidGtmId } from '@/lib/gtm-id';
import nextConfig from '../next.config';

const GOOD = 'GTM-AB12CD3';

describe('assertGtmId', () => {
  it('accepts a container ID', () => {
    expect(assertGtmId(GOOD)).toBe(GOOD);
    expect(isValidGtmId(GOOD)).toBe(true);
  });

  it.each([
    ['missing', undefined],
    ['empty', ''],
    ['prefix only', 'GTM-'],
    ['lower case', 'gtm-ab12cd3'],
    ['lower case suffix', 'GTM-ab12cd3'],
    ['a GA4 measurement ID', 'G-AB12CD34EF'],
    ['surrounding space', ' GTM-AB12CD3 '],
    ['two IDs', 'GTM-AB12CD3,GTM-ZZ99YY8'],
    ['the template placeholder', 'GTM-XXXXXXX'],
    ['not a string', 12345],
  ])('rejects a value that is %s', (_label, value) => {
    expect(isValidGtmId(value)).toBe(false);
    expect(() => assertGtmId(value)).toThrow(/NEXT_PUBLIC_GTM_ID/);
  });
});

describe('next.config.ts', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('stops a production build when the container ID is missing', () => {
    vi.stubEnv('NEXT_PUBLIC_GTM_ID', '');
    expect(() => nextConfig('phase-production-build')).toThrow(/NEXT_PUBLIC_GTM_ID/);
  });

  it('stops a production build when the container ID is malformed', () => {
    vi.stubEnv('NEXT_PUBLIC_GTM_ID', 'G-AB12CD34EF');
    expect(() => nextConfig('phase-production-build')).toThrow(/NEXT_PUBLIC_GTM_ID/);
  });

  it('lets a production build through with a valid container ID', () => {
    vi.stubEnv('NEXT_PUBLIC_GTM_ID', GOOD);
    expect(nextConfig('phase-production-build')).toMatchObject({ trailingSlash: false });
  });

  it('does not need the variable for local development or the running server', () => {
    vi.stubEnv('NEXT_PUBLIC_GTM_ID', '');
    expect(() => nextConfig('phase-development-server')).not.toThrow();
    expect(() => nextConfig('phase-production-server')).not.toThrow();
  });
});

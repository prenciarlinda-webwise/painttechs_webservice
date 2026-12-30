import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { BUSINESS_INFO } from '@/lib/constants';

// Reads the site's own source and fails when tracking code or contact details turn up
// outside the few files that are allowed to hold them.

const ROOT = path.resolve(import.meta.dirname, '..');
const SCAN_DIRS = ['src', 'scripts'];
const SCAN_FILES = ['next.config.ts', 'eslint.config.mjs', 'postcss.config.mjs', 'vitest.config.mts'];
const SOURCE = /\.(ts|tsx|mts|js|jsx|mjs|cjs|css|json)$/;

const TRACKING = 'src/lib/tracking.ts';
const LOADER = 'src/components/tracking/GoogleTagManager.tsx';
const PHONE_LINK = 'src/components/tracking/PhoneLink.tsx';
const EMAIL_LINK = 'src/components/tracking/EmailLink.tsx';
const WHATSAPP_LINK = 'src/components/tracking/WhatsAppLink.tsx';
// The one config object: the number and the address are written here and nowhere else.
const CONFIG = 'src/lib/constants.ts';
// The checker of the built pages names the link schemes and the attribute it looks for.
const RENDERED_CHECK = 'scripts/check-rendered-links.mjs';

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return SOURCE.test(entry.name) ? [full] : [];
  });
}

const files = [
  ...SCAN_DIRS.flatMap((dir) => walk(path.join(ROOT, dir))),
  ...SCAN_FILES.map((file) => path.join(ROOT, file)).filter((file) => fs.existsSync(file)),
].map((file) => ({ file: path.relative(ROOT, file), text: fs.readFileSync(file, 'utf8') }));

const isComment = (line: string) => /^\s*(\/\/|\/\*|\*|\{\/\*)/.test(line);

// Every "file:line" of code (comment lines are skipped) where the pattern is found, leaving
// out the files allowed to contain it.
function hits(pattern: RegExp, allowed: string[] = []): string[] {
  const found: string[] = [];
  for (const { file, text } of files) {
    if (allowed.includes(file)) continue;
    text.split('\n').forEach((line, i) => {
      if (!isComment(line) && pattern.test(line)) found.push(`${file}:${i + 1}: ${line.trim().slice(0, 100)}`);
    });
  }
  return found;
}

describe('the scan itself', () => {
  it('reads the source tree', () => {
    const names = files.map((f) => f.file);
    expect(files.length).toBeGreaterThan(80);
    for (const file of [TRACKING, LOADER, PHONE_LINK, EMAIL_LINK, WHATSAPP_LINK, CONFIG, RENDERED_CHECK, 'next.config.ts']) {
      expect(names).toContain(file);
    }
    expect(names).toContain('src/data/blog-posts.ts');
    expect(names).toContain('src/app/layout.tsx');
  });

  it('would notice a number, an address or a link scheme', () => {
    expect(hits(/tel:/, [])).not.toEqual([]);
    expect(hits(/mailto:/, [])).not.toEqual([]);
    expect(hits(WHATSAPP, [])).not.toEqual([]);
    expect(hits(PHONE, [])).not.toEqual([]);
    expect(hits(EMAIL, [])).not.toEqual([]);
    expect(hits(/dataLayer/, [])).not.toEqual([]);
  });
});

describe('GTM is the only tag loader', () => {
  it('has no gtag call, no gtag.js script and no pixel', () => {
    expect(
      hits(/\bgtag\s*\(|gtag\/js|google-analytics\.com|googleadservices\.com|\bfbq\s*\(|connect\.facebook\.net|clarity\.ms|hotjar\.com/),
    ).toEqual([]);
  });

  it('has no hardcoded GA4, Ads or GTM ID', () => {
    expect(hits(/\b(G|AW|GTM)-[A-Z0-9]{6,}\b/)).toEqual([]);
  });

  it('loads the container in one place only', () => {
    expect(hits(/googletagmanager\.com/, [LOADER])).toEqual([]);
  });

  it('reads the container ID from NEXT_PUBLIC_GTM_ID in the loader and the build check only', () => {
    expect(hits(/NEXT_PUBLIC_GTM_ID/, [LOADER, 'src/lib/required-env.mjs'])).toEqual([]);
  });
});

describe('the dataLayer contract', () => {
  it('touches the dataLayer only in the tracking module and the GTM loader', () => {
    expect(hits(/dataLayer/, [TRACKING, LOADER])).toEqual([]);
  });

  it('pushes no event other than page_context and form_success', () => {
    const events = files.flatMap(({ file, text }) =>
      [...text.matchAll(/\bevent\s*:\s*['"`]([^'"`]+)['"`]/g)].map((m) => `${file}: ${m[1]}`),
    );
    expect([...new Set(events)].sort()).toEqual([
      `${LOADER}: gtm.js`,
      `${TRACKING}: form_success`,
      `${TRACKING}: page_context`,
    ]);
  });

  // The one form of the site hands off to WhatsApp, which is not a form lead.
  it('calls trackFormSuccess nowhere: no form a visitor can reach is confirmed by a server', () => {
    expect(hits(/trackFormSuccess/, [TRACKING])).toEqual([]);
  });

  // The old multi-step form posts to Formspree without the reCAPTCHA checkbox and without
  // form_success. It must get both before a page shows it again.
  it('renders the retired Formspree form on no page', () => {
    const retiredForm = ['src/components/features/WhatsAppForm.tsx', 'src/components/features/WhatsAppButtonWithForm.tsx'];
    expect(hits(/\bWhatsAppForm\b|\bWhatsAppButtonWithForm\b/, retiredForm)).toEqual([]);
    expect(hits(/formspree/i, [...retiredForm, CONFIG])).toEqual([]);
    expect(hits(/\bFORMSPREE_ID\b/, [...retiredForm, CONFIG])).toEqual([]);
  });

  it('keeps no attribution of its own', () => {
    expect(hits(/document\.referrer|\bgclid\b|\bfbclid\b|URLSearchParams|first_?touch/i)).toEqual([]);
    // The one utm_ in the source is on the credit link to the agency, an outgoing address.
    expect(hits(/utm_/).filter((hit) => !/href="https:\/\/www\.klikoom\.com\//.test(hit))).toEqual([]);
  });

  it('calls trackPageContext from the page context component only', () => {
    expect(hits(/trackPageContext\s*\(/, [TRACKING])).toEqual([
      expect.stringMatching(/^src\/components\/tracking\/PageContext\.tsx:\d+: /),
    ]);
  });

  it('contains none of the retired event names', () => {
    const retired = [
      'cta_click', 'form_lead', 'lead', 'form_start', 'form_submit', 'call', 'estimate_request',
      'whatsapp_form_submit', 'high_intent_page', 'generate_lead', 'phone_click', 'email_click',
      'whatsapp_click', 'maps_click', 'quote_click', 'click_to_call',
    ];
    expect(hits(new RegExp(`['"\`](${retired.join('|')})['"\`]`))).toEqual([]);
  });

  it('has no inline onclick attribute', () => {
    expect(hits(/\bonclick\s*=/)).toEqual([]);
  });

  it('listens for clicks nowhere: phone, email and WhatsApp clicks are read by GTM from the links', () => {
    expect(hits(/addEventListener\(\s*['"`](click|mousedown|pointerdown|touchstart)['"`]/)).toEqual([]);
  });
});

// A US number in the usual spellings, and the business number with no punctuation at all.
// 555-01xx numbers are reserved for examples: the forms use one as a placeholder.
const PHONE = new RegExp(
  [
    String.raw`\(\d{3}\)\s?(?!555[-.\s]01)\d{3}[-.\s]\d{4}`,
    String.raw`\b\d{3}[-.](?!555[-.]01)\d{3}[-.]\d{4}\b`,
    String.raw`\+1[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{4}`,
    String.raw`\b1?${BUSINESS_INFO.phoneRaw.replace(/\D/g, '').slice(-10)}\b`,
  ].join('|'),
);
// Any address, apart from the reserved example.com used as a form placeholder.
const EMAIL = /[A-Za-z0-9._%+-]+@(?!example\.com\b)[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/;

const WHATSAPP = /wa\.me|(api|web)\.whatsapp\.com|whatsapp:\/\//;

describe('phone numbers, email addresses and WhatsApp links', () => {
  it('builds tel: links only in PhoneLink', () => {
    expect(hits(/tel:/, [PHONE_LINK, RENDERED_CHECK])).toEqual([]);
  });

  it('builds mailto: links only in EmailLink', () => {
    expect(hits(/mailto:/, [EMAIL_LINK, RENDERED_CHECK])).toEqual([]);
  });

  it('builds WhatsApp links only in WhatsAppLink', () => {
    expect(hits(WHATSAPP, [WHATSAPP_LINK, RENDERED_CHECK])).toEqual([]);
    expect(hits(/BUSINESS_INFO\.whatsapp\b/, [WHATSAPP_LINK])).toEqual([]);
  });

  it('opens no window and leaves no page by script', () => {
    expect(hits(/window\.open\s*\(|location\.(href\s*=[^=]|assign\s*\(|replace\s*\()/)).toEqual([]);
  });

  it('sets data-track-location only in the three link components', () => {
    expect(hits(/data-track-location/, [PHONE_LINK, EMAIL_LINK, WHATSAPP_LINK, RENDERED_CHECK])).toEqual([]);
  });

  it('keeps the phone number in lib/constants.ts and nowhere else', () => {
    expect(hits(PHONE, [CONFIG])).toEqual([]);
  });

  it('keeps the email address in lib/constants.ts and nowhere else', () => {
    expect(hits(EMAIL, [CONFIG])).toEqual([]);
  });

  it('reads the E.164 number outside the config only for the link and for schema markup', () => {
    expect(hits(/\bphoneRaw\b/, [CONFIG, PHONE_LINK, 'src/lib/schema.ts'])).toEqual([]);
  });

  it('reads the email address outside the config only for the link and for schema markup', () => {
    // The display number is read in many places (button labels, page titles), so whether it
    // always ends up inside a PhoneLink is checked on the built pages instead:
    // scripts/check-rendered-links.mjs.
    expect(hits(/BUSINESS_INFO\.email\b/, [EMAIL_LINK, 'src/lib/schema.ts'])).toEqual([]);
  });
});

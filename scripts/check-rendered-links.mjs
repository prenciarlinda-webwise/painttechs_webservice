// Reads the pages Next prerendered (run after `next build`) and fails when a phone number
// or an email address is shown as plain text, when a tel:, mailto: or WhatsApp link is not in
// the agreed form, or when a page is missing the Google Tag Manager container. This is the
// check on what visitors actually get; tests/scan.test.ts is the check on the source.
//
//   npm run build && npm run test:rendered

import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve(import.meta.dirname, '../.next/server/app');
const LOCATIONS = ['header', 'hero', 'body', 'sticky', 'footer', 'form'];
const LINK = /<a\b([^>]*)>([\s\S]*?)<\/a>/g;
// A US number in any of the usual spellings.
const PHONE_TEXT = /(?:\+?1[\s.-]?)?\(?\b\d{3}\)?[\s.-]?\d{3}[\s.-]\d{4}\b/g;
const EMAIL_TEXT = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;
const E164 = /^\+[1-9]\d{6,14}$/;
const ADDRESS = /^[^\s@<>"'?]+@[^\s@<>"'?]+\.[A-Za-z]{2,}$/;
// Next's own fallback page for a crash in the root layout: it does not use the layout.
const NO_LAYOUT = ['_global-error.html'];

function htmlFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

const attribute = (attrs, name) => new RegExp(`\\b${name}="([^"]*)"`).exec(attrs)?.[1];
const unescape = (value) => value.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');

const files = htmlFiles(OUT);
if (files.length === 0) {
  console.error(`No prerendered pages found in ${OUT}. Run "npm run build" first.`);
  process.exit(1);
}

const problems = [];
const containers = new Set();
let phoneLinks = 0;
let emailLinks = 0;
let whatsappLinks = 0;

for (const file of files) {
  const page = path.relative(OUT, file);
  const raw = fs.readFileSync(file, 'utf8');

  // Google Tag Manager: the <noscript> iframe is the first thing the layout puts in <body>,
  // on every page. Next adds an empty hidden <div> of its own ahead of the layout's output.
  if (!NO_LAYOUT.includes(page)) {
    const first = /<body\b[^>]*>\s*(?:<div hidden="">(?:<!--[^>]*-->)*<\/div>\s*)?<noscript><iframe\b[^>]*\bsrc="https:\/\/www\.googletagmanager\.com\/ns\.html\?id=(GTM-[A-Z0-9]+)"/.exec(raw);
    if (!first) problems.push(`${page}: the Google Tag Manager <noscript> iframe is not the first thing in <body>`);
    else containers.add(first[1]);
    for (const match of raw.matchAll(/\bGTM-[A-Z0-9]{4,}\b/g)) containers.add(match[0]);
    if (/\bgtag\s*\(|gtag\/js|google-analytics\.com\/|connect\.facebook\.net/.test(raw)) {
      problems.push(`${page}: a tag is loaded outside Google Tag Manager`);
    }
  }

  // Only what a visitor sees: no <head>, scripts (JSON-LD is exempt), styles or templates.
  let html = raw
    .replace(/<head[\s\S]*?<\/head>/gi, '')
    .replace(/<(script|style|template|noscript)\b[\s\S]*?<\/\1>/gi, '');

  html = html.replace(LINK, (all, attrs) => {
    const href = unescape(attribute(attrs, 'href') ?? '');
    const location = attribute(attrs, 'data-track-location');
    const isPhone = href.startsWith('tel:');
    const isEmail = href.startsWith('mailto:');
    const isWhatsApp = /wa\.me|whatsapp/i.test(href);
    if (!isPhone && !isEmail && !isWhatsApp) {
      // Every other link stays an ordinary link. Its text is checked below.
      if (location !== undefined) problems.push(`${page}: data-track-location on a link that is not tel:, mailto: or wa.me (${href})`);
      // A blog post writes a call link as [words](phone). It must not come out as a URL.
      if (/(^|\/)phone$/.test(href)) problems.push(`${page}: a call link from a blog post was not turned into a tel: link`);
      return all;
    }
    if (isPhone) {
      phoneLinks += 1;
      const number = href.slice('tel:'.length);
      if (!E164.test(number)) problems.push(`${page}: tel link "${number}" is not E.164`);
    } else if (isWhatsApp) {
      whatsappLinks += 1;
      if (!/^https:\/\/wa\.me\/[1-9]\d{6,14}(\?text=[^\s&]+)?$/.test(href)) problems.push(`${page}: WhatsApp link "${href}" is not https://wa.me/<number>`);
    } else {
      emailLinks += 1;
      const address = href.slice('mailto:'.length).split('?')[0];
      if (!ADDRESS.test(address)) problems.push(`${page}: mailto link "${address}" is not an email address`);
    }
    const kind = isPhone ? 'tel' : isWhatsApp ? 'WhatsApp' : 'mailto';
    if (!location) problems.push(`${page}: ${kind} link without data-track-location`);
    else if (!LOCATIONS.includes(location)) problems.push(`${page}: data-track-location="${location}" is not allowed`);
    if (/\bonclick=/i.test(attrs)) problems.push(`${page}: ${kind} link with an inline onclick`);
    // The words of a WhatsApp link are still checked below for a number or an address.
    return isWhatsApp ? all : ' ';
  });

  const text = html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ');
  for (const [pattern, what] of [[PHONE_TEXT, 'phone number'], [EMAIL_TEXT, 'email address']]) {
    for (const match of text.matchAll(pattern)) {
      const at = match.index ?? 0;
      const around = text.slice(Math.max(0, at - 50), at + match[0].length + 20).replace(/\s+/g, ' ').trim();
      problems.push(`${page}: ${what} outside a ${what === 'phone number' ? 'tel:' : 'mailto:'} link: "...${around}..."`);
    }
  }
}

if (containers.size > 1) problems.push(`more than one Google Tag Manager container in the built pages: ${[...containers].join(', ')}`);
if (phoneLinks === 0) problems.push('no tel: link found in any page');
if (emailLinks === 0) problems.push('no mailto: link found in any page');
if (whatsappLinks === 0) problems.push('no WhatsApp link found in any page');

if (problems.length) {
  const unique = [...new Set(problems)];
  console.error(`${unique.length} problem(s) in ${files.length} prerendered pages:\n`);
  for (const problem of unique.slice(0, 200)) console.error(`  ${problem}`);
  if (unique.length > 200) console.error(`  ... and ${unique.length - 200} more`);
  process.exit(1);
}
console.log(
  `OK: ${files.length} prerendered pages, ${phoneLinks} phone, ${emailLinks} email and ${whatsappLinks} WhatsApp links, ` +
    `every number and address is a link with a location, container ${[...containers][0]} on every page.`,
);

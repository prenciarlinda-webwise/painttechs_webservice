import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { BUSINESS_INFO } from '@/lib/constants';
import type { TrackLocation } from '@/lib/tracking';

// Every phone number on the site is rendered through this component, so every one of them
// is a tel: link in E.164 format with a data-track-location attribute. GTM counts calls from
// those two things alone: there is no click handler and no dataLayer push for a phone link.

const E164 = /^\+[1-9]\d{6,14}$/;

export function telHref(e164: string): string {
  if (!E164.test(e164)) {
    throw new Error(`Phone number "${e164}" is not in E.164 format: a plus sign, the country code, then digits only.`);
  }
  return `tel:${e164}`;
}

// Checked once, when the module loads: a bad number in lib/constants.ts fails the build.
export const PHONE_HREF = telHref(BUSINESS_INFO.phoneRaw);

// Copy that comes from the data files as markdown (blog posts) writes a call link with this
// word as its target: [Call us today](phone). The blog renderer turns it into a PhoneLink.
export const PHONE_LINK_TARGET = 'phone';

// Put on a number that sits inside a sentence: it is a link, so it can be tapped and
// counted, but it reads as the words around it (see globals.css).
export const LINK_AS_TEXT = 'link-as-text';

type PhoneLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  // Where on the page the link sits. Required, and only the six shared values are accepted.
  location: TrackLocation;
  // Defaults to the display number from lib/constants.ts.
  children?: ReactNode;
};

export default function PhoneLink({ location, children, ...rest }: PhoneLinkProps) {
  return (
    <a {...rest} href={PHONE_HREF} data-track-location={location}>
      {children ?? BUSINESS_INFO.phone}
    </a>
  );
}

// For prose that comes from the data files as a plain string (FAQ answers, blog copy):
// returns the same text with every occurrence of the business number turned into a
// PhoneLink, so no number is left on a page as plain text.
export function linkPhones(text: string, location: TrackLocation = 'body'): ReactNode {
  if (!text.includes(BUSINESS_INFO.phone)) return text;
  const parts = text.split(BUSINESS_INFO.phone);
  return parts.flatMap((part, i) =>
    i === 0 ? [part] : [<PhoneLink key={i} location={location} className={LINK_AS_TEXT} />, part],
  );
}

import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { BUSINESS_INFO } from '@/lib/constants';
import type { TrackLocation } from '@/lib/tracking';

// Every email address on the site is rendered through this component, so every one of them
// is a mailto: link with a data-track-location attribute. GTM counts email clicks from those
// two things alone: there is no click handler and no dataLayer push for an email link.

const ADDRESS = /^[^\s@<>"']+@[^\s@<>"']+\.[A-Za-z]{2,}$/;

// The optional subject is fixed text written in the page, never something a visitor typed.
export function mailtoHref(address: string, subject?: string): string {
  if (!ADDRESS.test(address)) throw new Error(`"${address}" is not an email address.`);
  return subject ? `mailto:${address}?subject=${encodeURIComponent(subject)}` : `mailto:${address}`;
}

// Checked once, when the module loads: a bad address in lib/constants.ts fails the build.
export const EMAIL_HREF = mailtoHref(BUSINESS_INFO.email);

type EmailLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  // Where on the page the link sits. Required, and only the six shared values are accepted.
  location: TrackLocation;
  // Subject line the visitor's mail program opens with.
  subject?: string;
  // Defaults to the address itself.
  children?: ReactNode;
};

export default function EmailLink({ location, subject, children, ...rest }: EmailLinkProps) {
  return (
    <a {...rest} href={subject ? mailtoHref(BUSINESS_INFO.email, subject) : EMAIL_HREF} data-track-location={location}>
      {children ?? BUSINESS_INFO.email}
    </a>
  );
}

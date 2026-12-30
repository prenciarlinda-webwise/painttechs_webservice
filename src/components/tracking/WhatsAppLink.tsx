import type { AnchorHTMLAttributes, ReactNode, Ref } from 'react';
import { BUSINESS_INFO, WHATSAPP_MESSAGE } from '@/lib/constants';
import type { TrackLocation } from '@/lib/tracking';

// Every WhatsApp entry on the site is rendered through this component, so every one of them
// is a wa.me link with a data-track-location attribute. GTM counts WhatsApp clicks from those
// two things alone: there is no click handler here and no dataLayer push for a WhatsApp link.
// It always opens in a new tab, so the page the visitor was on stays open.

const E164 = /^\+[1-9]\d{6,14}$/;

// The chat with the given number, opening with a message already written in it. wa.me takes
// the number in digits only, country code first.
export function whatsappHref(e164: string, message: string = WHATSAPP_MESSAGE): string {
  if (!E164.test(e164)) {
    throw new Error(`WhatsApp number "${e164}" is not in E.164 format: a plus sign, the country code, then digits only.`);
  }
  const chat = `https://wa.me/${e164.slice(1)}`;
  return message ? `${chat}?text=${encodeURIComponent(message)}` : chat;
}

// Checked once, when the module loads: a bad number in lib/constants.ts fails the build.
export const WHATSAPP_HREF = whatsappHref(BUSINESS_INFO.whatsapp);

type WhatsAppLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel'> & {
  // Where on the page the link sits. Required, and only the six shared values are accepted.
  location: TrackLocation;
  // The message the chat opens with. Defaults to the general quote request from
  // lib/constants.ts. The quote form passes the request the visitor has written.
  message?: string;
  children: ReactNode;
  ref?: Ref<HTMLAnchorElement>;
};

export default function WhatsAppLink({ location, message, children, ...rest }: WhatsAppLinkProps) {
  return (
    <a
      {...rest}
      href={message ? whatsappHref(BUSINESS_INFO.whatsapp, message) : WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      data-track-location={location}
    >
      {children}
    </a>
  );
}

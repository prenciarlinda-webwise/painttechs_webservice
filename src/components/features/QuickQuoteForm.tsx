'use client';

import { FormEvent, useRef, useState } from 'react';
import { SERVICES, getWhatsAppLink, BUSINESS_INFO } from '@/lib/constants';
import PhoneLink from '@/components/tracking/PhoneLink';
import { trackFormSuccess } from '@/lib/tracking';

interface QuickQuoteFormProps {
  locationName: string;
  defaultService?: string;
  promoTag?: string;
}

// The quote request as the WhatsApp message the visitor is about to send. Empty optional
// fields are left out, so the message never carries a blank "Email:" line.
function buildMessage(fields: {
  name: string;
  phone: string;
  email: string;
  service: string;
  project: string;
  locationName: string;
  page: string;
}): string {
  return [
    `Hi Paint-Techs! I'd like a free quote.`,
    '',
    `Name: ${fields.name}`,
    `Phone: ${fields.phone}`,
    ...(fields.email ? [`Email: ${fields.email}`] : []),
    `Service: ${fields.service}`,
    `Area: ${fields.locationName}`,
    ...(fields.project ? [`Project: ${fields.project}`] : []),
    '',
    `Sent from ${fields.page}`,
  ].join('\n');
}

// One step: pressing the button opens WhatsApp with the request already written, addressed
// to the business. The visitor presses send there. Nothing is posted to a server.
export default function QuickQuoteForm({ locationName, defaultService = '', promoTag }: QuickQuoteFormProps) {
  // Set once WhatsApp has been opened; the same link is then offered again in case the
  // browser blocked the new tab or the visitor closed it.
  const [whatsappLink, setWhatsappLink] = useState<string | null>(null);
  // True once this form has handed its request to WhatsApp. A second submit (a double
  // click, Enter pressed twice) is ignored, so one chat is opened and one lead is counted.
  const handedOff = useRef(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (handedOff.current) return;
    handedOff.current = true;
    const data = new FormData(e.currentTarget);
    const value = (field: string) => String(data.get(field) ?? '').trim();
    const link = getWhatsAppLink(
      buildMessage({
        name: value('name'),
        phone: value('phone'),
        email: value('email'),
        service: value('serviceType'),
        project: value('project'),
        locationName,
        page: `paint-techs.com${window.location.pathname}${promoTag ? ` (ref: ${promoTag})` : ''}`,
      }),
    );
    setWhatsappLink(link);
    // The hand-off to WhatsApp is the lead. Only the fact is recorded, never what was typed,
    // and before the chat opens, because that can take this tab to WhatsApp.
    trackFormSuccess('whatsapp', 'form');
    // Opened inside the click itself, so browsers treat it as the visitor's own action.
    // If a new tab is refused, WhatsApp opens in this one instead.
    const opened = window.open(link, '_blank');
    if (opened) opened.opener = null;
    else window.location.href = link;
  }

  if (whatsappLink) {
    return (
      <div className="w-full max-w-md bg-white p-6 md:p-8 text-ink">
        <h3 className="pr-8 text-ink">One more tap: press send in WhatsApp.</h3>
        <p className="mt-2 text-ink-soft">
          WhatsApp opened with your {locationName} quote request already written. Press send there and a
          Paint-Techs estimator will reply within 24 hours.
        </p>
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5 w-full">
          Open WhatsApp again
        </a>
        <PhoneLink location="form" className="btn btn-outline mt-3 w-full">
          Or call now: {BUSINESS_INFO.phone}
        </PhoneLink>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-6 md:p-8 text-ink">
      <div className="mb-5 pr-8">
        <h3 className="text-ink">Request a free quote in {locationName}</h3>
        <p className="mt-1 text-sm text-ink-soft">Free, no-obligation. Replies within 24h.</p>
      </div>

      <div className="space-y-3">
        <div>
          <input
            type="text"
            required
            name="name"
            placeholder="Your name"
            aria-label="Your name"
            autoComplete="name"
            className="field"
          />
        </div>
        <div>
          <input
            type="tel"
            required
            name="phone"
            placeholder="Phone (e.g. 904-555-0123)"
            aria-label="Phone"
            autoComplete="tel"
            className="field"
          />
        </div>
        <div>
          <input
            type="email"
            name="email"
            placeholder="Email (optional)"
            aria-label="Email (optional)"
            autoComplete="email"
            className="field"
          />
        </div>
        <div>
          <select
            name="serviceType"
            required
            defaultValue={defaultService}
            aria-label="Service needed"
            className="field"
          >
            <option value="">Service needed…</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.name}>{s.name}</option>
            ))}
          </select>
        </div>
        <div>
          <textarea
            name="project"
            rows={2}
            placeholder="A line about your project (optional)"
            aria-label="A line about your project (optional)"
            className="field resize-none"
          />
        </div>
      </div>

      <button type="submit" className="btn btn-primary mt-4 w-full">
        Send my request on WhatsApp
      </button>

      <p className="mt-3 text-sm text-ink-soft">
        Opens WhatsApp with your request written for you. Free quote, reply within 24 hours.
      </p>
    </form>
  );
}

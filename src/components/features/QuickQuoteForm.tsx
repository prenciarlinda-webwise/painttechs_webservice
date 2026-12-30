'use client';

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { SERVICES, BUSINESS_INFO } from '@/lib/constants';
import PhoneLink from '@/components/tracking/PhoneLink';
import WhatsAppLink from '@/components/tracking/WhatsAppLink';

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

// One step: the button of a filled-in form is a WhatsApp link with the request already
// written, addressed to the business. The visitor presses it, WhatsApp opens, and they press
// send there. Nothing is posted to a server, nothing is opened by script, and the form
// reports no lead: GTM counts the press as a WhatsApp click, from the link itself.
export default function QuickQuoteForm({ locationName, defaultService = '', promoTag }: QuickQuoteFormProps) {
  const sendLink = useRef<HTMLAnchorElement>(null);
  // The request as a WhatsApp message, once the form passes the browser's own checks. Null
  // while a required field is empty or a value is refused: there is then no WhatsApp link
  // to press at all, only a button that makes the browser point at the field.
  const [message, setMessage] = useState<string | null>(null);
  // True once the visitor has pressed the WhatsApp link. The form then says what is left to
  // do in WhatsApp. It never says the request was sent, because it cannot know.
  const [opened, setOpened] = useState(false);
  // Set when the link should take the focus as soon as it is drawn.
  const focusLink = useRef(false);

  function readMessage(form: HTMLFormElement): string | null {
    if (!form.checkValidity()) return null;
    const data = new FormData(form);
    const value = (field: string) => String(data.get(field) ?? '').trim();
    return buildMessage({
      name: value('name'),
      phone: value('phone'),
      email: value('email'),
      service: value('serviceType'),
      project: value('project'),
      locationName,
      page: `paint-techs.com${window.location.pathname}${promoTag ? ` (ref: ${promoTag})` : ''}`,
    });
  }

  // An incomplete form never gets here: the browser stops it and names the field. This is
  // reached only when every field is valid but the page has not noticed, as when a browser
  // fills them in without telling it. Nothing is sent from here either: the link is drawn
  // and takes the focus, and the visitor presses it.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = readMessage(e.currentTarget);
    setMessage(next);
    if (next === null) return;
    if (sendLink.current) sendLink.current.focus();
    else focusLink.current = true;
  }

  // With the link in place of the button, Enter in a field would do nothing. It moves the
  // focus to the link instead, where a second Enter opens WhatsApp.
  function handleKeyDown(e: KeyboardEvent<HTMLFormElement>) {
    if (e.key !== 'Enter' || message === null || !(e.target instanceof HTMLInputElement)) return;
    e.preventDefault();
    sendLink.current?.focus();
  }

  useEffect(() => {
    if (!focusLink.current || message === null) return;
    focusLink.current = false;
    sendLink.current?.focus();
  }, [message]);

  return (
    <form
      onSubmit={handleSubmit}
      onChange={(e) => setMessage(readMessage(e.currentTarget))}
      onKeyDown={handleKeyDown}
      className="w-full max-w-md bg-white p-6 md:p-8 text-ink"
    >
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

      {message === null ? (
        <button type="submit" className="btn btn-primary mt-4 w-full">
          Send my request on WhatsApp
        </button>
      ) : (
        <WhatsAppLink
          ref={sendLink}
          location="form"
          message={message}
          className="btn btn-primary mt-4 w-full"
          onClick={() => setOpened(true)}
        >
          Send my request on WhatsApp
        </WhatsAppLink>
      )}

      {opened ? (
        <div role="status" className="mt-4">
          <p className="font-semibold text-ink">One more tap: press send in WhatsApp.</p>
          <p className="mt-1 text-sm text-ink-soft">
            WhatsApp opened with your {locationName} quote request already written. Press send there and a
            Paint-Techs estimator will reply within 24 hours.
          </p>
          <PhoneLink location="form" className="btn btn-outline mt-3 w-full">
            Or call now: {BUSINESS_INFO.phone}
          </PhoneLink>
        </div>
      ) : (
        <p className="mt-3 text-sm text-ink-soft">
          Opens WhatsApp with your request written for you. Free quote, reply within 24 hours.
        </p>
      )}
    </form>
  );
}

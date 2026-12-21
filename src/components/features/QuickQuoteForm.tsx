'use client';

import { useForm, ValidationError } from '@formspree/react';
import { FORMSPREE_ID, SERVICES, getPhoneLink, BUSINESS_INFO } from '@/lib/constants';

interface QuickQuoteFormProps {
  locationName: string;
  defaultService?: string;
  promoTag?: string;
}

export default function QuickQuoteForm({ locationName, defaultService = '', promoTag }: QuickQuoteFormProps) {
  const [state, handleSubmit] = useForm(FORMSPREE_ID);

  if (state.succeeded) {
    return (
      <div className="w-full max-w-md bg-white p-6 md:p-8 text-ink">
        <h3 className="pr-8 text-ink">Thanks, we got it.</h3>
        <p className="mt-2 text-ink-soft">
          A Paint-Techs estimator will reach out within 24 hours about your {locationName} project.
        </p>
        <a href={getPhoneLink()} className="btn btn-outline mt-5 w-full">
          Or call now: {BUSINESS_INFO.phone}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-6 md:p-8 text-ink">
      <div className="mb-5 pr-8">
        <h3 className="text-ink">Request a free quote in {locationName}</h3>
        <p className="mt-1 text-sm text-ink-soft">Free, no-obligation. Replies within 24h.</p>
      </div>

      {/* Hidden routing context — appears in the Formspree inbox so we know which page submitted */}
      <input type="hidden" name="_subject" value={`New quote — ${locationName} (${promoTag || 'site'})`} />
      <input type="hidden" name="location" value={locationName} />
      {promoTag && <input type="hidden" name="promoTag" value={promoTag} />}

      <div className="space-y-3">
        <div>
          <input
            type="text"
            required
            name="name"
            placeholder="Your name"
            aria-label="Your name"
            className="field"
          />
          <ValidationError field="name" prefix="Name" errors={state.errors} className="text-sm text-danger mt-1" />
        </div>
        <div>
          <input
            type="tel"
            required
            name="phone"
            placeholder="Phone (e.g. 904-555-0123)"
            aria-label="Phone"
            className="field"
          />
          <ValidationError field="phone" prefix="Phone" errors={state.errors} className="text-sm text-danger mt-1" />
        </div>
        <div>
          <input
            type="email"
            name="email"
            placeholder="Email (optional)"
            aria-label="Email (optional)"
            className="field"
          />
          <ValidationError field="email" prefix="Email" errors={state.errors} className="text-sm text-danger mt-1" />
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
          <ValidationError field="project" prefix="Project" errors={state.errors} className="text-sm text-danger mt-1" />
        </div>
      </div>

      <ValidationError errors={state.errors} className="text-sm text-danger mt-3" />

      <button type="submit" disabled={state.submitting} className="btn btn-primary mt-4 w-full">
        {state.submitting ? 'Sending…' : 'Request my free quote'}
      </button>

      <p className="mt-3 text-sm text-ink-soft">
        Free quote. We reply within 24 hours. Your info stays private.
      </p>
    </form>
  );
}

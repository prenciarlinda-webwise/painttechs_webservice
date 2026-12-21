import Link from 'next/link';
import { SERVICES } from '@/lib/constants';

interface ServicePickerProps {
  label?: string;
  className?: string;
}

// Native <details> dropdown — no JS, no client component, links stay crawlable for SEO.
// Not rendered anywhere at the moment.
export default function ServicePicker({
  label = 'Pick a service',
  className = '',
}: ServicePickerProps) {
  return (
    <details className={`group relative inline-block ${className}`}>
      <summary className="btn btn-outline list-none">
        {label}
        <svg
          className="w-4 h-4 transition-transform group-open:rotate-180"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="square" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </summary>
      <ul role="list" className="absolute z-20 left-0 mt-1 w-72 bg-primer">
        {SERVICES.map((service) => (
          <li key={service.id}>
            <Link href={`/${service.slug}`} className="block px-4 py-3 hover:bg-white transition-colors">
              <span className="block font-semibold text-ink">{service.name}</span>
              <span className="block text-sm text-ink-soft line-clamp-1">{service.shortDescription}</span>
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

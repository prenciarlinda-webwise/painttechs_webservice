import Link from 'next/link';
import { Container } from '@/components/ui';
import JsonLd from './JsonLd';
import { generateBreadcrumbSchema } from '@/lib/schema';
import { BUSINESS_INFO } from '@/lib/constants';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  const allItems = [{ label: 'Home', href: '/' }, ...items];

  const schemaItems = allItems.map((item) => ({
    name: item.label,
    url: item.href ? `${BUSINESS_INFO.website}${item.href}` : '',
  }));

  return (
    <>
      <JsonLd data={generateBreadcrumbSchema(schemaItems)} />
      <div className="bg-primer py-3">
        <Container>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-y-1 text-sm">
              {allItems.map((item, index) => (
                <li key={index} className="flex items-center">
                  {index > 0 && (
                    <span aria-hidden="true" className="mx-2.5 text-ink-soft">/</span>
                  )}
                  {item.href && index < allItems.length - 1 ? (
                    <Link href={item.href} className="text-ink-soft hover:text-cobalt transition-colors">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="font-semibold text-ink">{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </Container>
      </div>
    </>
  );
}

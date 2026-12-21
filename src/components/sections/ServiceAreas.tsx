import Link from 'next/link';
import { Container } from '@/components/ui';
import { SERVICE_AREAS } from '@/lib/constants';

export default function ServiceAreas() {
  return (
    <section className="section bg-primer">
      <Container>
        <h2>Serving Jacksonville &amp; Northeast Florida</h2>
        <p className="lead mt-4">
          Paint-Techs proudly serves homeowners and businesses throughout the greater Jacksonville area.
        </p>

        <ul className="mt-10 flex max-w-[60rem] flex-wrap gap-x-8 gap-y-4 text-lg">
          {SERVICE_AREAS.map((area) => (
            <li key={area.slug}>
              <Link
                href={`/${area.slug}-house-painters`}
                title={`${area.name} Painters - House Painting Services`}
                className="link"
              >
                {area.name}, FL
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-10">
          <Link href="/areas-we-serve" title="All Service Areas - Northeast Florida Painters" className="btn btn-outline">
            View All Service Areas
          </Link>
        </p>
      </Container>
    </section>
  );
}

import Link from 'next/link';
import Container from '@/components/ui/Container';
import type { ServicesShowcaseBlock } from '@/data/locations';

interface ServicesShowcaseProps {
  block: ServicesShowcaseBlock;
}

// Column spans on a 6-column grid so the last row is always full.
function spanClass(index: number, count: number) {
  const wide = count % 3 === 0 ? 0 : count % 3 === 1 ? 4 : 2;
  const lg = index < wide ? 'lg:col-span-3' : 'lg:col-span-2';
  const sm = count % 2 === 1 && index === count - 1 ? 'sm:col-span-2' : '';
  return `${sm} ${lg}`.trim();
}

// Per client direction 2026-05-09: location pages should emphasize service types
// (interior, exterior, cabinet, pool deck, commercial) over neighborhood enumeration.
// SIL block already covers local areas inline, so this section is the primary
// services-emphasis surface on every location page.
export default function ServicesShowcase({ block }: ServicesShowcaseProps) {
  return (
    <section className="section bg-white">
      <Container>
        <div className="mb-10 md:mb-14">
          <h2 className="max-w-[24ch]">{block.heading}</h2>
          {block.intro && <p className="lead mt-4">{block.intro}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-x-10 gap-y-12">
          {block.cards.map((card, i) => (
            <Link
              key={card.serviceSlug}
              href={`/${card.serviceSlug}`}
              className={`group flex flex-col ${spanClass(i, block.cards.length)}`}
            >
              <h3>{card.serviceName}</h3>
              <p className="mt-3 flex-1 text-ink-soft">{card.tagline}</p>
              <span className="link mt-4 self-start group-hover:text-cobalt-dark">See full scope</span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

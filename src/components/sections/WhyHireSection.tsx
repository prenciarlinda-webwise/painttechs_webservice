import Container from '@/components/ui/Container';
import type { WhyHireCard } from '@/data/locations';

interface WhyHireSectionProps {
  heading: string;
  cards: WhyHireCard[];
}

// Column spans on a 6-column grid so the last row is always full.
function spanClass(index: number, count: number) {
  const wide = count % 3 === 0 ? 0 : count % 3 === 1 ? 4 : 2;
  const lg = index < wide ? 'lg:col-span-3' : 'lg:col-span-2';
  const sm = count % 2 === 1 && index === count - 1 ? 'sm:col-span-2' : '';
  return `${sm} ${lg}`.trim();
}

export default function WhyHireSection({ heading, cards }: WhyHireSectionProps) {
  return (
    <section className="section bg-primer">
      <Container>
        <h2 className="mb-10 md:mb-14 max-w-[24ch]">{heading}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-x-10 gap-y-12">
          {cards.map((card, i) => (
            <div key={card.title} className={spanClass(i, cards.length)}>
              <h3>{card.title}</h3>
              <p className="mt-3 text-ink-soft">{card.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

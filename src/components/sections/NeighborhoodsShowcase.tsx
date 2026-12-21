import Container from '@/components/ui/Container';
import type { NeighborhoodsBlock } from '@/data/locations';

interface NeighborhoodsShowcaseProps {
  block: NeighborhoodsBlock;
}

// Column spans on a 6-column grid so the last row is always full.
function spanClass(index: number, count: number) {
  const wide = count % 3 === 0 ? 0 : count % 3 === 1 ? 4 : 2;
  const lg = index < wide ? 'lg:col-span-3' : 'lg:col-span-2';
  const sm = count % 2 === 1 && index === count - 1 ? 'sm:col-span-2' : '';
  return `${sm} ${lg}`.trim();
}

export default function NeighborhoodsShowcase({ block }: NeighborhoodsShowcaseProps) {
  return (
    <section className="section bg-white">
      <Container>
        <div className="mb-10 md:mb-14">
          <h2 className="max-w-[24ch]">{block.heading}</h2>
          {block.intro && <p className="lead mt-4">{block.intro}</p>}
        </div>

        <div className="space-y-14">
          {block.groups.map((group, gi) => (
            <div key={gi}>
              {group.groupTitle && <h3 className="mb-6">{group.groupTitle}</h3>}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-x-10 gap-y-10">
                {group.entries.map((entry, i) => (
                  <div
                    key={entry.name}
                    className={spanClass(i, group.entries.length)}
                  >
                    <h4>{entry.name}</h4>
                    <p className="mt-2 text-ink-soft">{entry.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

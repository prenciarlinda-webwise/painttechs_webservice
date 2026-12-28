import Container from '@/components/ui/Container';
import { BUSINESS_INFO } from '@/lib/constants';
import PhoneLink, { LINK_AS_TEXT } from '@/components/tracking/PhoneLink';

interface PriceRow {
  label: string;
  detail: string;
  range: string;
}

interface PricingSnapshotProps {
  heading?: string;
  /** Kept for existing callers; the kicker above the heading is no longer shown. */
  subheading?: string;
  intro?: string;
  rows?: PriceRow[];
  hourlyRate?: string;
}

const DEFAULT_ROWS: PriceRow[] = [
  { label: 'Interior painting, 2,000 sq ft home', detail: 'Walls, ceilings, trim — 2 coats Sherwin-Williams Emerald or Aura', range: '$3,500 – $7,500' },
  { label: 'Interior painting, 3,000 sq ft home', detail: 'Whole-home interior repaint, color consult included', range: '$5,000 – $12,000' },
  { label: 'Exterior painting, 2,000 sq ft home', detail: 'Power wash, scrape, prime, 2 coats UV-resistant exterior — Florida-spec', range: '$4,000 – $9,000' },
  { label: 'Exterior painting, 3,000 sq ft home', detail: 'Two-story with detailed trim, wood rot repair as needed', range: '$7,000 – $15,000' },
  { label: 'Kitchen cabinet painting', detail: 'HVLP spray, ~30–40 doors, full prep + bonding primer', range: '$3,000 – $8,000' },
  { label: 'Single-room repaint', detail: 'Bedroom or living room, walls + trim, 1 day', range: '$300 – $800' },
  { label: 'Pool deck cool-deck coating', detail: 'Heat-reflective coating, slip-resistant additive', range: '$3 – $8 / sq ft' },
  { label: 'Commercial painting', detail: 'Quoted per project — off-hours / weekend scheduling available', range: 'Per project' },
];

// Prices as a borderless grid of items: no table, no header row, no rules.
export default function PricingSnapshot({
  heading = 'How much does it cost to paint a house in Jacksonville, FL?',
  intro = 'Painting a 2,000 sq ft house in Jacksonville typically costs between $3,500 and $9,000 depending on whether you are repainting the interior, exterior, or both. The most common drivers of price are square footage, paint line (Sherwin-Williams Duration vs. SuperPaint, for example), surface condition, prep depth, and how many stories the home is. Florida humidity and UV exposure also push us toward premium paint systems on every exterior project, which slightly increases up-front cost but doubles repaint cycle from 5 to 10 years.',
  rows = DEFAULT_ROWS,
  hourlyRate = '$40 – $80 per hour for a professional painter in Jacksonville, FL. Most local painting companies — including Paint-Techs LLC — quote by the project rather than by the hour so you know the full cost up front.',
}: PricingSnapshotProps) {
  return (
    <section className="section bg-white" id="pricing">
      <Container>
        <h2 className="max-w-[26ch]">{heading}</h2>
        <p className="mt-6 max-w-[72ch]">{intro}</p>

        <ul className="mt-12 grid gap-x-16 gap-y-10 md:mt-16 md:grid-cols-2">
          {rows.map((row) => (
            <li key={row.label}>
              <p className="text-2xl font-extrabold tracking-tight md:text-3xl">{row.range}</p>
              <p className="mt-2 text-lg font-bold">{row.label}</p>
              <p className="mt-1 text-ink-soft">{row.detail}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-x-16 gap-y-10 md:mt-20 md:grid-cols-2">
          <div>
            <h3>What is the hourly rate for a painter in Jacksonville, Florida?</h3>
            <p className="mt-3 text-ink-soft">{hourlyRate}</p>
          </div>
          <div>
            <h3>Is a free, on-site estimate really free?</h3>
            <p className="mt-3 text-ink-soft">
              Yes. Every Paint-Techs LLC estimate is free, written, itemized, and includes a fixed price (not a range). No deposit and no commitment until you sign. Estimates available daily 8 AM – 10 PM at <PhoneLink location="body" className={LINK_AS_TEXT} />.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-14">
          <PhoneLink location="body" className="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer">
            Get my free quote — {BUSINESS_INFO.phone}
          </PhoneLink>
          <p className="text-ink-soft">Open daily 8 AM – 10 PM. Same-week scheduling.</p>
        </div>
      </Container>
    </section>
  );
}

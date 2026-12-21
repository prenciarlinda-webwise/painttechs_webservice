import { BUSINESS_INFO } from '@/lib/constants';

// Not rendered anywhere since the redesign (badge rows were removed from the
// location pages). Kept as a plain text list in case it is wanted again.
const POINTS = [
  `${BUSINESS_INFO.aggregateRating.ratingValue} rating, ${BUSINESS_INFO.aggregateRating.reviewCount} Google reviews`,
  'Licensed & insured in FL',
  'Sherwin-Williams & Benjamin Moore',
  'Evening estimates until 10 PM',
];

export default function TrustBadgeRow() {
  return (
    <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-ink-soft">
      {POINTS.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  );
}

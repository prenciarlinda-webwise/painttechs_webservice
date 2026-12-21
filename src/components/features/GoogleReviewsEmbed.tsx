import { BUSINESS_INFO } from '@/lib/constants';
import { Testimonial, TOTAL_GOOGLE_REVIEWS, GOOGLE_RATING } from '@/data/testimonials';

interface GoogleReviewsEmbedProps {
  reviews: Testimonial[];
  className?: string;
  /** Show the "Write a review" link next to "Read all reviews on Google". */
  writeReviewLink?: boolean;
}

// Google's own colours are used in this component only (G mark, stars,
// initial avatars, card border, link). Everything else uses the site tokens.
const AVATAR_COLOURS = ['#1a73e8', '#d93025', '#188038', '#b06000', '#9334e6', '#007b83'];

const STAR_PATH =
  'M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z';

function GoogleMark({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

function Stars({ rating, className }: { rating: number; className: string }) {
  return (
    <div className="flex" role="img" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          className={`${className} ${i < rating ? 'text-star' : 'text-line'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d={STAR_PATH} />
        </svg>
      ))}
    </div>
  );
}

const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

// Column spans on a 6-column grid so that the last row is always full:
// multiples of three sit three across; otherwise the first two (or four)
// cards sit two across and the rest three across.
function spanClass(index: number, count: number) {
  const wide = count % 3 === 0 ? 0 : count % 3 === 1 ? 4 : 2;
  const lg = index < wide ? 'lg:col-span-3' : 'lg:col-span-2';
  const md = count % 2 === 1 && index === count - 1 ? 'md:col-span-2' : '';
  return `${md} ${lg}`.trim();
}

export default function GoogleReviewsEmbed({ reviews, className = '', writeReviewLink = true }: GoogleReviewsEmbedProps) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 mb-8">
        <div className="flex items-center gap-4">
          <GoogleMark className="w-9 h-9 flex-shrink-0" />
          <div>
            <p className="font-bold leading-tight">Google reviews</p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1">
              <span className="text-xl font-bold leading-none">{GOOGLE_RATING.toFixed(1)}</span>
              <Stars rating={5} className="w-5 h-5" />
              <span className="text-sm text-ink-soft">{TOTAL_GOOGLE_REVIEWS} reviews</span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {writeReviewLink && (
            <a
              href="https://search.google.com/local/writereview?placeid=ChIJFVjxkBFX-YgR0DtgEv1TtWQ"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1a73e8] hover:underline underline-offset-4"
            >
              Write a review
            </a>
          )}
          <a
            href={BUSINESS_INFO.links.gmb}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#1a73e8] hover:underline underline-offset-4"
          >
            Read all reviews on Google
          </a>
        </div>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
        {reviews.map((review, index) => (
          <li
            key={review.id}
            className={`flex flex-col bg-white border border-[#dadce0] p-6 ${spanClass(index, reviews.length)}`}
          >
            <div className="flex items-start gap-3">
              <span
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full font-semibold text-white"
                style={{ background: AVATAR_COLOURS[index % AVATAR_COLOURS.length] }}
                aria-hidden="true"
              >
                {review.name.charAt(0)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold leading-snug">{review.name}</p>
                <p className="text-xs text-ink-soft">{formatDate(review.date)}</p>
              </div>
              <GoogleMark className="w-5 h-5 flex-shrink-0" />
            </div>
            <div className="mt-4">
              <Stars rating={review.rating} className="w-[18px] h-[18px]" />
            </div>
            <p className="mt-3 text-ink">{review.text}</p>
            <p className="mt-auto pt-4 text-xs text-ink-soft">
              {review.service}, {review.location}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

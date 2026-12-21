'use client';

import { useRef } from 'react';
import { BUSINESS_INFO } from '@/lib/constants';
import { Testimonial, GOOGLE_RATING, TOTAL_GOOGLE_REVIEWS } from '@/data/testimonials';

interface GoogleReviewsSliderProps {
  reviews: Testimonial[];
  className?: string;
}

// This component deliberately uses Google's own colours (G mark, star yellow,
// link blue, greys, initial avatars) so it reads as Google reviews. They are
// not part of the site palette and are not used anywhere else.
const AVATAR_COLORS = ['#1a73e8', '#d93025', '#188038', '#b06000', '#9334e6', '#007b83'];

function GoogleG({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

function Stars({ rating, className = 'w-5 h-5' }: { rating: number; className?: string }) {
  return (
    <div className="flex" role="img" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          className={className}
          fill={i < Math.round(rating) ? '#FBBC04' : '#dadce0'}
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function GoogleReviewsSlider({ reviews, className = '' }: GoogleReviewsSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const slide = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 16 : track.clientWidth;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
    const atStart = track.scrollLeft <= 8;
    if (direction === 1 && atEnd) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (direction === -1 && atStart) {
      track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: direction * step, behavior: 'smooth' });
    }
  };

  const arrowClass =
    'flex h-11 w-11 items-center justify-center border border-[#dadce0] bg-white text-[#202124] hover:bg-[#f1f3f4] transition-colors cursor-pointer';

  return (
    <div className={className}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <GoogleG className="h-10 w-10" />
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-2xl font-bold leading-none text-[#202124]">{GOOGLE_RATING.toFixed(1)}</span>
              <Stars rating={GOOGLE_RATING} />
            </div>
            <p className="mt-1 text-sm text-[#5f6368]">Based on {TOTAL_GOOGLE_REVIEWS} Google reviews</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => slide(-1)} className={arrowClass} aria-label="Previous review">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="square" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button type="button" onClick={() => slide(1)} className={arrowClass} aria-label="Next review">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="square" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div ref={trackRef} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto">
        {reviews.map((review, index) => (
          <article
            key={review.id}
            className="flex shrink-0 basis-full snap-start flex-col border border-[#dadce0] bg-white p-6 sm:basis-[calc(50%-0.5rem)] lg:basis-[calc(33.333%-0.667rem)]"
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-lg font-medium text-white"
                style={{ backgroundColor: AVATAR_COLORS[index % AVATAR_COLORS.length] }}
                aria-hidden="true"
              >
                {review.name.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-[#202124]">{review.name}</p>
                <p className="text-sm text-[#5f6368]">{formatDate(review.date)}</p>
              </div>
              <GoogleG className="h-5 w-5 flex-shrink-0" />
            </div>
            <div className="mt-4">
              <Stars rating={review.rating} className="w-[18px] h-[18px]" />
            </div>
            <p className="mt-3 text-base text-[#202124]">{review.text}</p>
          </article>
        ))}
      </div>

      <p className="mt-6">
        <a
          href={BUSINESS_INFO.links.gmb}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#1a73e8] underline underline-offset-4 hover:text-[#174ea6]"
        >
          Read all reviews on Google
        </a>
      </p>
    </div>
  );
}

'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

export interface ProjectImage {
  src: string;
  alt: string;
  title: string;
  category: string;
}

interface ProjectGalleryProps {
  images: ProjectImage[];
  /** Tailwind grid-column classes; pick counts that leave no empty cells. */
  gridClassName?: string;
  /** Tile shape. Use `square` with `contain` for the white-canvas collages. */
  aspect?: 'landscape' | 'square';
  fit?: 'cover' | 'contain';
  sizes?: string;
}

type Filter = 'all' | 'before' | 'after';

// Photo grid for the project pages: optional Before/After filter, plain
// captions under each photo, and a lightbox.
export default function ProjectGallery({
  images,
  gridClassName = 'grid-cols-1 sm:grid-cols-3',
  aspect = 'landscape',
  fit = 'cover',
  sizes = '(min-width: 640px) 33vw, 100vw',
}: ProjectGalleryProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const beforeCount = images.filter((img) => img.category === 'before').length;
  const afterCount = images.filter((img) => img.category === 'after').length;
  const showFilter = beforeCount > 0 && afterCount > 0;

  const visible = filter === 'all' ? images : images.filter((img) => img.category === filter);
  const current = openIndex === null ? null : images[openIndex];

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIndex(null);
      if (e.key === 'ArrowRight') setOpenIndex((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === 'ArrowLeft') setOpenIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [openIndex, images.length]);

  const tabs: { id: Filter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'before', label: `Before (${beforeCount})` },
    { id: 'after', label: `After (${afterCount})` },
  ];

  return (
    <>
      {showFilter && (
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              aria-pressed={filter === tab.id}
              className={`px-4 py-2 text-sm font-semibold border transition-colors ${
                filter === tab.id
                  ? 'bg-cobalt border-cobalt text-white'
                  : 'bg-white border-line text-ink hover:border-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      <div className={`grid gap-x-4 gap-y-8 ${gridClassName}`}>
        {visible.map((image) => (
          <figure key={image.src}>
            <button
              type="button"
              onClick={() => setOpenIndex(images.findIndex((img) => img.src === image.src))}
              aria-label={`Open photo: ${image.title}`}
              className={`group relative block w-full overflow-hidden cursor-pointer ${
                aspect === 'square' ? 'aspect-square' : 'aspect-[4/3]'
              } ${fit === 'contain' ? 'bg-white' : 'bg-primer'}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={sizes}
                className={`${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
              />
            </button>
            <figcaption className="mt-3 text-sm font-semibold text-ink">{image.title}</figcaption>
          </figure>
        ))}
      </div>

      {current && openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setOpenIndex(null)}
        >
          <button
            type="button"
            onClick={() => setOpenIndex(null)}
            aria-label="Close photo"
            className="absolute top-4 right-4 z-10 p-2 text-white hover:text-night-soft"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="square" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setOpenIndex((openIndex - 1 + images.length) % images.length);
            }}
            aria-label="Previous photo"
            className="absolute left-2 sm:left-4 z-10 p-2 text-white hover:text-night-soft"
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="square" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setOpenIndex((openIndex + 1) % images.length);
            }}
            aria-label="Next photo"
            className="absolute right-2 sm:right-4 z-10 p-2 text-white hover:text-night-soft"
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="square" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={current.src}
              alt={current.alt}
              width={1200}
              height={900}
              sizes="100vw"
              className="object-contain w-full h-auto max-h-[78vh]"
            />
            <p className="mt-4 text-center text-white">{current.title}</p>
          </div>
        </div>
      )}
    </>
  );
}

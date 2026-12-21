'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CropImage } from '@/components/ui';
import type { GalleryProject } from '@/data/gallery';

// Some gallery files are before/after collages: two photos on a white square
// canvas. Showing them cropped to cover would cut both photos, so each half is
// shown on its own with a plain text label. Rectangles are in source pixels.
type Rect = { x: number; y: number; width: number; height: number };
const COLLAGES: Record<string, { width: number; height: number; before: Rect; after: Rect }> = {
  '/images/cabinet-painting-before-after-nocatee-before-after.webp': {
    width: 1024,
    height: 1024,
    before: { x: 20, y: 216, width: 480, height: 574 },
    after: { x: 524, y: 225, width: 480, height: 574 },
  },
  '/images/cabinet-painting-before-after-ponte-vedra-beach-fl-before-after.webp': {
    width: 1024,
    height: 1024,
    before: { x: 20, y: 126, width: 480, height: 574 },
    after: { x: 524, y: 152, width: 480, height: 574 },
  },
};

type Tile =
  | { kind: 'photo'; imageIndex: number; src: string; alt: string }
  | { kind: 'crop'; imageIndex: number; src: string; alt: string; label: 'Before' | 'After'; rect: Rect; width: number; height: number };

function buildTiles(project: GalleryProject): Tile[] {
  const tiles: Tile[] = [];
  project.images.forEach((image, imageIndex) => {
    const collage = COLLAGES[image.src];
    if (collage) {
      tiles.push({ kind: 'crop', imageIndex, src: image.src, alt: `${image.alt} (before)`, label: 'Before', rect: collage.before, width: collage.width, height: collage.height });
      tiles.push({ kind: 'crop', imageIndex, src: image.src, alt: `${image.alt} (after)`, label: 'After', rect: collage.after, width: collage.width, height: collage.height });
    } else {
      tiles.push({ kind: 'photo', imageIndex, src: image.src, alt: image.alt });
    }
  });
  return tiles;
}

// Column spans on a 12-column grid, chosen so no row is left with a hole.
function spansFor(count: number, allCrops: boolean): string[] {
  if (allCrops) {
    // Portrait crops come in before/after pairs: two pairs to a row on desktop.
    return Array(count).fill(count % 4 === 0 ? 'col-span-6 lg:col-span-3' : 'col-span-6');
  }
  if (count === 1) return [''];
  if (count === 2 || count === 4) return Array(count).fill('col-span-12 sm:col-span-6');
  const remainder = count % 3;
  const wide = remainder === 1 ? 4 : remainder === 2 ? 2 : 0;
  const narrow = (count - wide) % 2 === 0 ? 'col-span-6 sm:col-span-4' : 'col-span-12 sm:col-span-4';
  return Array.from({ length: count }, (_, i) => (i < wide ? 'col-span-12 sm:col-span-6' : narrow));
}

interface ProjectGalleryProps {
  projects: GalleryProject[];
  /** When given, shows filter buttons. The first entry is treated as "show all". */
  categories?: string[];
  /** Shown when there is nothing to list. */
  emptyMessage?: string;
}

export default function ProjectGallery({ projects, categories, emptyMessage = 'No projects found in this category.' }: ProjectGalleryProps) {
  const allLabel = categories?.[0];
  const [activeCategory, setActiveCategory] = useState(allLabel);
  const [lightbox, setLightbox] = useState<{ project: GalleryProject; index: number } | null>(null);

  const visible = !categories || activeCategory === allLabel
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const close = () => setLightbox(null);
  const step = useCallback((delta: number) => {
    setLightbox((current) => {
      if (!current) return current;
      const total = current.project.images.length;
      return { ...current, index: (current.index + delta + total) % total };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightbox, step]);

  return (
    <>
      {categories && (
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`btn btn-sm ${activeCategory === category ? 'btn-primary' : 'btn-outline'}`}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {visible.length === 0 && <p className="text-ink-soft">{emptyMessage}</p>}

      <div className="space-y-16 md:space-y-24">
        {visible.map((project) => {
          const tiles = buildTiles(project);
          const allCrops = tiles.every((t) => t.kind === 'crop');
          const spans = spansFor(tiles.length, allCrops);
          const photoCount = project.images.length;

          const intro = (
            <>
              <h2>{project.title}</h2>
              <p className="lead mt-4">
                {project.category} painting in {project.location}. {project.description}
              </p>
              <p className="mt-4 text-sm text-ink-soft">
                {photoCount} {photoCount === 1 ? 'photo' : 'photos'}. Select a photo to enlarge it.
              </p>
              {project.projectUrl && (
                <p className="mt-4">
                  <Link href={project.projectUrl} className="link">
                    View Project
                  </Link>
                </p>
              )}
            </>
          );

          const renderTile = (tile: Tile, i: number, span: string, sizes: string) => (
            <figure key={`${tile.src}-${i}`} className={span}>
              <button
                type="button"
                onClick={() => setLightbox({ project, index: tile.imageIndex })}
                aria-label={`Open photo: ${tile.alt}`}
                className="group block w-full overflow-hidden cursor-pointer bg-primer"
              >
                {tile.kind === 'crop' ? (
                  <CropImage
                    src={tile.src}
                    alt={tile.alt}
                    sourceWidth={tile.width}
                    sourceHeight={tile.height}
                    crop={tile.rect}
                    sizes="(min-width: 1024px) 640px, 100vw"
                  />
                ) : (
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={tile.src}
                      alt={tile.alt}
                      fill
                      sizes={sizes}
                      className="object-cover"
                    />
                  </div>
                )}
              </button>
              {tile.kind === 'crop' && (
                <figcaption className="mt-2 text-sm font-semibold">{tile.label}</figcaption>
              )}
            </figure>
          );

          // A single photo sits beside its text; several photos go in a grid below it.
          if (tiles.length === 1) {
            return (
              <article key={project.id} className="grid lg:grid-cols-12 gap-x-8 gap-y-8 items-center">
                <div className="lg:col-span-5">{intro}</div>
                <div className="lg:col-span-7">
                  {renderTile(tiles[0], 0, '', '(min-width: 1024px) 684px, 100vw')}
                </div>
              </article>
            );
          }

          return (
            <article key={project.id}>
              {intro}
              <div className="mt-10 grid grid-cols-12 gap-3 sm:gap-4">
                {tiles.map((tile, i) =>
                  renderTile(tile, i, spans[i], '(min-width: 1024px) 590px, (min-width: 640px) 50vw, 100vw')
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.project.title} photos`}
          className="fixed inset-0 z-[100] bg-black/85 flex flex-col"
          onClick={close}
        >
          <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-4 text-white" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm">
              <span className="font-semibold">{lightbox.project.title}</span>, {lightbox.project.location}
              <span className="ml-4">
                {lightbox.index + 1} / {lightbox.project.images.length}
              </span>
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              className="flex h-11 w-11 items-center justify-center border border-white text-white hover:bg-white hover:text-ink transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="square" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="relative flex-1 min-h-0 mx-4 sm:mx-20 mb-6" onClick={(e) => e.stopPropagation()}>
            <Image
              src={lightbox.project.images[lightbox.index].src}
              alt={lightbox.project.images[lightbox.index].alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          {lightbox.project.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(-1); }}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center border border-white bg-black text-white hover:bg-white hover:text-ink transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="square" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(1); }}
                aria-label="Next photo"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center border border-white bg-black text-white hover:bg-white hover:text-ink transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="square" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}

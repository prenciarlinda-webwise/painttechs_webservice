import Image from 'next/image';
import { ReactNode } from 'react';
import Container from './Container';

interface PageHeroProps {
  /** The page's single h1. */
  title: ReactNode;
  description?: ReactNode;
  /** Optional photo. Shown full-bleed behind the text with one flat overlay. */
  image?: { src: string; alt: string; title?: string };
  /** Buttons. */
  children?: ReactNode;
  /** Use for long titles such as article and case-study headlines. */
  longTitle?: boolean;
}

// Inner-page hero: title, description, buttons. Plain dark band, or a photo
// with a single flat overlay when the page has a relevant one.
export default function PageHero({ title, description, image, children, longTitle = false }: PageHeroProps) {
  return (
    <section className="relative bg-night text-white">
      {image && (
        <>
          <Image
            src={image.src}
            alt={image.alt}
            title={image.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-night/65" />
        </>
      )}
      <Container className="relative">
        <div className={`max-w-3xl ${image ? 'py-20 md:py-28' : 'py-16 md:py-24'}`}>
          <h1 className={longTitle ? 'title-long' : undefined}>{title}</h1>
          {description && (
            <div className="mt-6 max-w-[60ch] text-lg md:text-xl text-white">{description}</div>
          )}
          {children && <div className="mt-8 flex flex-col sm:flex-row gap-3">{children}</div>}
        </div>
      </Container>
    </section>
  );
}

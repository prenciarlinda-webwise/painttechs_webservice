import Image from 'next/image';

interface CropImageProps {
  src: string;
  alt: string;
  /** Natural size of the source file in pixels. */
  sourceWidth: number;
  sourceHeight: number;
  /** The rectangle of the source to show, in source pixels. */
  crop: { x: number; y: number; width: number; height: number };
  sizes?: string;
  className?: string;
}

// Shows one rectangle of a larger image. Used for the combined before/after
// collages, where each file holds two photos on a white canvas.
export default function CropImage({ src, alt, sourceWidth, sourceHeight, crop, sizes, className = '' }: CropImageProps) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: `${crop.width} / ${crop.height}` }}
    >
      <Image
        src={src}
        alt={alt}
        width={sourceWidth}
        height={sourceHeight}
        sizes={sizes}
        style={{
          position: 'absolute',
          maxWidth: 'none',
          height: 'auto',
          width: `${(sourceWidth / crop.width) * 100}%`,
          left: `${(-crop.x / crop.width) * 100}%`,
          top: `${(-crop.y / crop.height) * 100}%`,
        }}
      />
    </div>
  );
}

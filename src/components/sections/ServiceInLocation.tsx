import Container from '@/components/ui/Container';
import type { ParagraphSegment } from '@/data/locations';

interface ServiceInLocationProps {
  heading: string;
  paragraph: ParagraphSegment[];
  mapEmbedSrc: string;
  postalCodes: string[];
  driveTimeFromHQ?: string;
}

export default function ServiceInLocation({
  heading,
  paragraph,
  mapEmbedSrc,
  postalCodes,
  driveTimeFromHQ,
}: ServiceInLocationProps) {
  return (
    <section className="section bg-primer">
      <Container>
        <div className="grid lg:grid-cols-12 gap-x-8 gap-y-10 items-start">
          <div className="lg:col-span-6">
            <h2>{heading}</h2>

            <p className="mt-6 text-lg">
              {paragraph.map((seg, i) => {
                if (typeof seg === 'string') return <span key={i}>{seg}</span>;
                return (
                  <a key={i} href={seg.href} target="_blank" rel="noopener noreferrer" className="link">
                    {seg.text}
                  </a>
                );
              })}
            </p>

            {postalCodes.length > 0 && (
              <p className="mt-6 text-ink-soft">ZIP codes we cover include {postalCodes.join(', ')}.</p>
            )}

            {driveTimeFromHQ && <p className="mt-2 text-ink-soft">{driveTimeFromHQ}</p>}
          </div>

          <div className="lg:col-span-6">
            <iframe
              title="Paint-Techs LLC on Google Maps"
              src={mapEmbedSrc}
              width="100%"
              height="400"
              className="block w-full"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import { Container, CropImage } from '@/components/ui';

// The homepage feature: real jobs, shown before and after.
//
// 1. Commercial retail renovation: two separate photos of the same room
//    (the boxed-in office with the double doors), taken from the same corner.
// 2. Exterior repaint: one combined before/after file. Both halves show the
//    same house from the same side (same agave bed, same palm, same window).
// 3. Kitchen cabinets: two combined before/after files from the same kitchen.
//
// The combined files are 1024x1024 collages on a white canvas, so each photo is
// cut out of its file with CropImage.

const CABINET_SIZES = '(min-width: 1024px) 620px, 110vw';
const EXTERIOR_SIZES = '(min-width: 768px) 800px, 135vw';

const EXTERIOR_FILE = '/images/interior-painting-before-after-fernandina-beach-fl-8.webp';
const KITCHEN_FILE = '/images/cabinet-painting-before-after-nocatee-before-after.webp';
const BAR_FILE = '/images/cabinet-painting-before-after-ponte-vedra-beach-fl-before-after.webp';

function Label({ children }: { children: string }) {
  return <p className="mb-2 font-bold">{children}</p>;
}

export default function BeforeAfter() {
  return (
    <section className="section bg-white">
      <Container>
        <div className="mb-10 md:mb-14">
          <h2>Before and after</h2>
          <p className="lead mt-4">
            Three Paint-Techs jobs, photographed as we found them and as we left them.
          </p>
        </div>

        <div className="space-y-16 md:space-y-24">
          {/* Job 1: commercial retail space */}
          <article>
            <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
              <div>
                <Label>Before</Label>
                <Image
                  src="/images/commercial-painting-before-retail-prep.webp"
                  alt="Commercial retail renovation before - retail space preparation Jacksonville FL"
                  width={1000}
                  height={750}
                  sizes="(min-width: 768px) 600px, 100vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div>
                <Label>After</Label>
                <Image
                  src="/images/commercial-painting-services-retail-space.webp"
                  alt="Commercial retail renovation completed Jacksonville FL"
                  width={1000}
                  height={750}
                  sizes="(min-width: 768px) 600px, 100vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
            <h3 className="mt-5">Commercial retail renovation, Jacksonville, FL</h3>
            <p className="mt-1">
              <Link href="/commercial-retail-renovation" className="link">
                View this project
              </Link>
            </p>
          </article>

          {/* Job 2: exterior repaint */}
          <article>
            <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
              <div>
                <Label>Before</Label>
                <CropImage
                  src={EXTERIOR_FILE}
                  alt="Stucco home before exterior painting, tan walls"
                  sourceWidth={1024}
                  sourceHeight={1024}
                  crop={{ x: 117, y: 18, width: 790, height: 485 }}
                  sizes={EXTERIOR_SIZES}
                />
              </div>
              <div>
                <Label>After</Label>
                <CropImage
                  src={EXTERIOR_FILE}
                  alt="The same stucco home after exterior painting, blue-gray walls with white trim"
                  sourceWidth={1024}
                  sourceHeight={1024}
                  crop={{ x: 117, y: 522, width: 790, height: 485 }}
                  sizes={EXTERIOR_SIZES}
                />
              </div>
            </div>
            <h3 className="mt-5">Exterior repaint, single-story stucco home</h3>
            <p className="mt-1">
              <Link href="/exterior-painting" title="Exterior Painting Jacksonville FL" className="link">
                About exterior painting
              </Link>
            </p>
          </article>

          {/* Job 3: kitchen cabinets */}
          <article>
            <div className="grid grid-cols-2 gap-x-5 gap-y-6 md:gap-x-8 lg:grid-cols-4">
              <div>
                <Label>Before</Label>
                <CropImage
                  src={KITCHEN_FILE}
                  alt="Kitchen cabinets before refinishing, brown stain, Nocatee FL"
                  sourceWidth={1024}
                  sourceHeight={1024}
                  crop={{ x: 17, y: 280, width: 485, height: 571 }}
                  sizes={CABINET_SIZES}
                />
              </div>
              <div>
                <Label>After</Label>
                <CropImage
                  src={KITCHEN_FILE}
                  alt="The same kitchen cabinets after refinishing in white, Nocatee FL"
                  sourceWidth={1024}
                  sourceHeight={1024}
                  crop={{ x: 522, y: 226, width: 485, height: 571 }}
                  sizes={CABINET_SIZES}
                />
              </div>
              <div>
                <Label>Before</Label>
                <CropImage
                  src={BAR_FILE}
                  alt="Bar cabinets and wine rack before refinishing, brown stain"
                  sourceWidth={1024}
                  sourceHeight={1024}
                  crop={{ x: 17, y: 215, width: 485, height: 571 }}
                  sizes={CABINET_SIZES}
                />
              </div>
              <div>
                <Label>After</Label>
                <CropImage
                  src={BAR_FILE}
                  alt="The same bar cabinets and wine rack after refinishing in light gray"
                  sourceWidth={1024}
                  sourceHeight={1024}
                  crop={{ x: 522, y: 240, width: 485, height: 571 }}
                  sizes={CABINET_SIZES}
                />
              </div>
            </div>
            <h3 className="mt-5">Kitchen cabinet refinishing, Nocatee, FL</h3>
            <p className="mt-1">
              <Link href="/cabinet-refinishing-nocatee" className="link">
                View this project
              </Link>
            </p>
          </article>
        </div>

        <p className="mt-14 md:mt-20">
          <Link href="/gallery" title="Painting Project Gallery Jacksonville" className="btn btn-outline">
            See more projects in the gallery
          </Link>
        </p>
      </Container>
    </section>
  );
}

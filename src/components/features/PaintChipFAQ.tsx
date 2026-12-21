import { FaqList } from '@/components/ui';

interface FAQ {
  question: string;
  answer: string;
}

interface PaintChipFAQProps {
  faqs: FAQ[];
  heading: string;
  subheading?: string;
}

// Plain FAQ block: heading, intro, then the accordion rows below.
// (The name is historical; there is no paint-chip styling any more.)
export default function PaintChipFAQ({ faqs, heading, subheading }: PaintChipFAQProps) {
  return (
    <div>
      <h2>{heading}</h2>
      {subheading && <p className="lead mt-4">{subheading}</p>}
      <FaqList faqs={faqs} className="mt-10 md:mt-14 max-w-[860px]" />
    </div>
  );
}

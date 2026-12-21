interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  /** Kept for existing callers; section headings are always left-aligned. */
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export default function SectionHeading({ title, subtitle, light = false, className = '' }: SectionHeadingProps) {
  return (
    <div className={`mb-10 md:mb-14 ${className}`}>
      <h2 className="max-w-[24ch]">{title}</h2>
      {subtitle && (
        <p className={`lead mt-4 ${light ? 'text-night-soft' : ''}`}>{subtitle}</p>
      )}
    </div>
  );
}

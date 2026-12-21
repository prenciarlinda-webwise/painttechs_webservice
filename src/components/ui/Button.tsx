import Link from 'next/link';
import { ReactNode } from 'react';

// Two button styles only: a solid cobalt primary and a 1px outline secondary.
// `white` is the outline for dark bands and photos; `secondary` is kept as an
// alias of `outline` so existing callers keep working.
interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'white' | 'whatsapp';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  external?: boolean;
  icon?: ReactNode;
  title?: string;
}

const VARIANT_CLASSES = {
  primary: 'btn-primary',
  secondary: 'btn-outline',
  outline: 'btn-outline',
  white: 'btn-outline-light',
  whatsapp: 'btn-whatsapp',
} as const;

const SIZE_CLASSES = {
  sm: 'btn-sm',
  md: '',
  lg: 'btn-lg',
} as const;

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  external = false,
  icon,
  title,
}: ButtonProps) {
  const classes = `btn ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.replace(/\s+/g, ' ').trim();

  const content = (
    <>
      {icon}
      {children}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes} title={title}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} title={title}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes} title={title}>
      {content}
    </button>
  );
}

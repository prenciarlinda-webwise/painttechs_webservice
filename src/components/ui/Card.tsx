import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Kept for existing callers; cards no longer lift or cast shadows. */
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

// A plain block. No border, no box, no shadow: content is separated by
// whitespace and section backgrounds, not by frames.
export default function Card({ children, className = '' }: CardProps) {
  return <div className={className}>{children}</div>;
}

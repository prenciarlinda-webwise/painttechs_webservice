import { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

// Content width is 1200px; the extra 64px is the side padding.
export default function Container({ children, className = '', size = 'lg' }: ContainerProps) {
  const sizeClasses = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-[1264px]',
    xl: 'max-w-[1264px]',
    full: 'max-w-full',
  };

  return (
    <div className={`mx-auto w-full px-5 sm:px-8 ${sizeClasses[size]} ${className}`}>
      {children}
    </div>
  );
}

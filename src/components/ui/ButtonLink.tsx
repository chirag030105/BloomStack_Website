import Link from 'next/link';
import React from 'react';

type ButtonVariant = 'primary' | 'primary-dark' | 'secondary' | 'secondary-dark' | 'ghost';

interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  magnetic?: boolean;
  className?: string;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-teal-accessible text-white hover:bg-teal-hover shadow-[0_6px_18px_-8px_rgba(11,113,115,0.65)]',
  'primary-dark':
    'bg-aqua text-navy hover:bg-aqua-soft shadow-[0_10px_24px_-12px_rgba(130,216,207,0.45)]',
  secondary:
    'border border-navy/20 bg-white text-navy hover:border-teal-accessible hover:text-teal-accessible',
  'secondary-dark':
    'border border-white/25 bg-white/5 text-white hover:border-aqua hover:bg-white/10',
  ghost:
    'text-teal-accessible hover:text-navy underline-offset-4 hover:underline',
};

const sizeClasses = {
  sm: 'px-4 py-2 text-[0.875rem]',
  md: 'px-5 py-3 text-[0.9375rem]',
  lg: 'px-6 py-3.5 text-[0.96875rem]',
};

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  magnetic = false,
  className = '',
  children,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      data-magnetic={magnetic ? 'true' : undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold leading-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </Link>
  );
}

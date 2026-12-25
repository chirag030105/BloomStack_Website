import React from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  surface?: 'light' | 'dark';
  align?: 'left' | 'center';
  maxWidth?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  surface = 'light',
  align = 'left',
  maxWidth = 'max-w-3xl',
}: SectionHeaderProps) {
  const isDark = surface === 'dark';
  const alignClasses = align === 'center' ? 'mx-auto text-center' : 'text-left';

  return (
    <div className={`${maxWidth} ${alignClasses}`} data-animate="section-header">
      {eyebrow && (
        <p
          className={`text-eyebrow mb-3 ${
            isDark ? 'text-aqua' : 'text-teal-accessible'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`heading-section ${
          isDark ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[1.0625rem] leading-[1.68] ${
            isDark ? 'text-slate-on-dark' : 'text-blue-grey'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

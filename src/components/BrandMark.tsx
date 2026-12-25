import React from 'react';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  className?: string;
}

/**
 * Custom BloomStack geometric wordmark (proposed mark pending founder approval).
 * Stacked architectural layers blossoming subtly upward — stays within official Teal Trust palette.
 */
export function BrandMark({ variant = 'dark', showTagline = false, className = '' }: BrandMarkProps) {
  const isDarkSurface = variant === 'dark';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Base container */}
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="9"
          fill={isDarkSurface ? '#112A45' : '#0B1F33'}
          stroke={isDarkSurface ? 'rgba(130, 216, 207, 0.28)' : 'rgba(11, 31, 51, 0.12)'}
          strokeWidth="1.25"
        />
        {/* Lower stack layer */}
        <path
          d="M9 22.5L18 27L27 22.5L24.2 21.1L18 24.2L11.8 21.1L9 22.5Z"
          fill="#0F8B8D"
        />
        {/* Middle stack layer */}
        <path
          d="M9 17.75L18 22.25L27 17.75L24.2 16.35L18 19.45L11.8 16.35L9 17.75Z"
          fill="#3BB5B2"
        />
        {/* Top blossoming layer */}
        <path
          d="M18 8.5L27 13L18 17.5L9 13L18 8.5Z"
          fill="#82D8CF"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.2rem] font-extrabold tracking-[-0.03em] ${
            isDarkSurface ? 'text-white' : 'text-navy'
          }`}
        >
          Bloom<span className={isDarkSurface ? 'text-aqua' : 'text-teal-accessible'}>Stack</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[0.68rem] font-medium tracking-[0.04em] ${
              isDarkSurface ? 'text-slate-on-dark' : 'text-blue-grey'
            }`}
          >
            Software built to grow.
          </span>
        )}
      </span>
    </span>
  );
}

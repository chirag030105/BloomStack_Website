import Image from 'next/image';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  className?: string;
}

export function BrandMark({ showTagline = false, className = '' }: BrandMarkProps) {
  return (
    <span className={`inline-block shrink-0 select-none ${showTagline ? 'w-[280px]' : 'w-[240px] 2xl:w-[260px]'} ${className}`}>
      {/* Trim only the transparent outer margin while keeping the complete logo. */}
      <span className="relative block aspect-[1345/265] w-full overflow-hidden">
        <Image
          src="/branding/bloomstack-final-logo.png"
          alt="BloomStack — Turning ideas into impact"
          width={1600}
          height={533}
          unoptimized
          loading="eager"
          className="absolute left-[-9.665%] top-[-47.17%] h-auto w-[118.96%] max-w-none"
        />
      </span>
    </span>
  );
}

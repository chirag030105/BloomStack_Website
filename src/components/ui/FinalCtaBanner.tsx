import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ButtonLink } from './ButtonLink';

interface FinalCtaBannerProps {
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function FinalCtaBanner({
  title,
  description,
  primaryLabel = 'Start Your Project',
  primaryHref = '/get-a-quote',
  secondaryLabel = 'Talk to Our Team',
  secondaryHref = '/contact',
}: FinalCtaBannerProps) {
  return (
    <section
      className="relative overflow-hidden bg-navy py-20 text-white on-dark sm:py-24"
      data-surface="dark"
      data-animate="cta-band"
    >
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal/20 blur-3xl"
      />
      <div className="container-site relative">
        <div className="flex flex-col justify-between gap-8 rounded-2xl border border-aqua/20 bg-navy-elevated/85 p-8 shadow-[var(--shadow-dark)] sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-eyebrow mb-3 text-aqua">Start a conversation</p>
            <h2 className="heading-section text-white">{title}</h2>
            <p className="mt-4 text-[1.0625rem] leading-[1.68] text-slate-on-dark">
              {description}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0 lg:flex-col xl:flex-row">
            <ButtonLink href={primaryHref} variant="primary-dark" size="lg" magnetic>
              {primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={secondaryHref} variant="secondary-dark" size="lg">
              {secondaryLabel}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

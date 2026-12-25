import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/ButtonLink';

export const metadata: Metadata = {
  title: 'Page Not Found | BloomStack',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="on-dark relative overflow-hidden bg-navy py-24 text-white sm:py-32" data-surface="dark">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-narrow relative">
        <p className="font-mono text-[0.9rem] font-bold uppercase tracking-[0.12em] text-aqua">
          Error 404
        </p>
        <h1 className="display-page mt-3 text-white" data-animate="hero-heading">
          We could not find that page
        </h1>
        <p className="mt-5 max-w-xl text-[1.08rem] leading-[1.7] text-slate-on-dark" data-animate="hero-copy">
          The page you are looking for may have moved, or the address may have been typed incorrectly. These links may help:
        </p>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {[
            { label: 'Explore our services', href: '/services' },
            { label: 'See how we work', href: '/process' },
            { label: 'Read our insights', href: '/insights' },
            { label: 'Contact our team', href: '/contact' },
          ].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex items-center justify-between rounded-xl border border-white/15 bg-navy-elevated px-5 py-3.5 text-[0.95rem] font-medium text-white transition-colors hover:border-aqua hover:text-aqua"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <ButtonLink href="/" variant="primary-dark" size="lg">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to the Homepage
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

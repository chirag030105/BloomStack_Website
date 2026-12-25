import React from 'react';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SITE_CONFIG } from '@/content/site-config';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Accessibility Statement | BloomStack',
  description:
    "BloomStack's commitment to an accessible website, and how to tell us about any barrier you encounter.",
  path: '/accessibility',
  noindex: !SITE_CONFIG.legalApproved.accessibility,
});

export default function AccessibilityPage() {
  return (
    <>
      <section className="on-dark bg-navy py-14 text-white sm:py-20" data-surface="dark">
        <div className="container-narrow">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Accessibility', path: '/accessibility' }]} />
          <h1 className="display-page text-white" data-animate="hero-heading">Accessibility statement</h1>
        </div>
      </section>

      <section className="bg-mist py-14 sm:py-20">
        <div className="container-narrow rounded-2xl border border-mist-border bg-white p-7 sm:p-10 editorial-prose space-y-8">
          <section>
            <p>
              BloomStack wants its website to be usable by as many people as possible, including people who use assistive technologies. We aim to follow recognized accessibility practices inspired by the Web Content Accessibility Guidelines (WCAG).
              {SITE_CONFIG.accessibilityTargetLevel
                ? ` Our assessed target level is ${SITE_CONFIG.accessibilityTargetLevel}.`
                : ' Formal third-party conformance testing has not yet been completed.'}
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">Measures we include</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-blue-grey">
              <li>Semantic HTML landmarks, single H1 hierarchy and descriptive link labels.</li>
              <li>Skip-to-content navigation and visible keyboard focus indicators.</li>
              <li>Accessible color-contrast pairings for text, buttons and form states.</li>
              <li>Properly labeled form controls with accessible validation announcements.</li>
              <li>Full respect for the operating system <code>prefers-reduced-motion</code> setting.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">Tell us about a barrier</h2>
            <p className="mt-2.5">
              If you find part of this website difficult to use, please let us know through our{' '}
              <Link href="/contact" className="font-medium text-teal-accessible underline">
                contact form
              </Link>
              {SITE_CONFIG.contactEmail ? ` or email us at ${SITE_CONFIG.contactEmail}` : ''} with a description of the problem and the page affected. We will do our best to respond and improve.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}

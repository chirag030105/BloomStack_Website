import React from 'react';
import { ThankYouGate } from '@/components/ThankYouGate';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Thank You | BloomStack',
  description: 'Confirmation after submitting a BloomStack contact or project enquiry.',
  path: '/thank-you',
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <section className="on-dark relative overflow-hidden bg-navy text-white" data-surface="dark">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative">
        <ThankYouGate />
      </div>
    </section>
  );
}

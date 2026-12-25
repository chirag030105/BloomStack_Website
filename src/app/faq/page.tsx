import React from 'react';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Accordion } from '@/components/ui/Accordion';
import { FinalCtaBanner } from '@/components/ui/FinalCtaBanner';
import { JsonLd } from '@/components/ui/JsonLd';
import { FAQ_GROUPS } from '@/content/pages';
import { buildFaqSchema, buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'FAQ | Working with BloomStack',
  description:
    'Answers to common questions about working with BloomStack: planning, cost, delivery, support and our six core services.',
  path: '/faq',
});

export default function FaqPage() {
  const allFaqs = FAQ_GROUPS.flatMap((g) => g.items);

  return (
    <>
      <JsonLd data={buildFaqSchema(allFaqs)} />

      <section className="on-dark bg-navy py-16 text-white sm:py-24" data-surface="dark">
        <div className="container-site">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'FAQ', path: '/faq' }]} />
          <div className="max-w-3xl">
            <p className="text-eyebrow mb-4 text-aqua">Frequently Asked Questions</p>
            <h1 className="display-page text-white" data-animate="hero-heading">
              Frequently asked questions
            </h1>
            <p className="mt-6 text-[1.1rem] leading-[1.72] text-slate-on-dark" data-animate="hero-copy">
              Straightforward answers about how BloomStack works, what affects cost and timing, and what to expect from our services. If your question is not here,{' '}
              <Link href="/contact" className="font-semibold text-aqua underline underline-offset-2 hover:text-white">
                contact our team
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-24">
        <div className="container-narrow space-y-12">
          {FAQ_GROUPS.map((group) => (
            <div key={group.id} id={group.id}>
              <h2 className="heading-section mb-5 text-navy">{group.title}</h2>
              <Accordion items={group.items} />
            </div>
          ))}
        </div>
      </section>

      <FinalCtaBanner
        title="Still have questions?"
        description="Reach out with your question or share a project idea and we will respond with clear next steps."
        primaryLabel="Talk to Our Team"
        primaryHref="/contact"
        secondaryLabel="Get a Project Estimate"
        secondaryHref="/get-a-quote"
      />
    </>
  );
}

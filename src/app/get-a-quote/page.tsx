import React from 'react';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { JsonLd } from '@/components/ui/JsonLd';
import { buildFaqSchema, buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Get a Project Estimate | BloomStack',
  description:
    'Tell BloomStack about your website, software or product idea and request a project estimate. See what to include and what happens after you submit.',
  path: '/get-a-quote',
});

const QUOTE_FAQS = [
  {
    question: 'What if I do not know exactly what I need?',
    answer:
      'That is fine. Describe the problem you are trying to solve, and we will help you define the scope.',
  },
  {
    question: 'Can I share confidential information in the form?',
    answer:
      'Please keep the first message general if the details are sensitive. We can discuss confidentiality arrangements before you share more.',
  },
];

export default function GetAQuotePage() {
  return (
    <>
      <JsonLd data={buildFaqSchema(QUOTE_FAQS)} />

      <section className="on-dark bg-navy py-16 text-white sm:py-24" data-surface="dark">
        <div className="container-site">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Get a Quote', path: '/get-a-quote' }]} />
          <div className="max-w-3xl">
            <p className="text-eyebrow mb-4 text-aqua">Project Enquiry</p>
            <h1 className="display-page text-white" data-animate="hero-heading">
              Tell us about your project and get a project estimate
            </h1>
            <p className="mt-6 text-[1.1rem] leading-[1.72] text-slate-on-dark" data-animate="hero-copy">
              The more clearly we understand what you want to achieve, the more useful our estimate will be. You do not need every answer. Share what you know, and we will help with the rest.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-24">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Structured Quote Form */}
            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-mist-border bg-white p-6 shadow-[var(--shadow-subtle)] sm:p-9">
                <h2 className="font-display text-[1.6rem] font-bold text-navy">
                  Project details
                </h2>
                <p className="mt-2 mb-7 text-[0.96rem] text-blue-grey">
                  No file uploads are required at this stage — links to references or notes are welcome.
                </p>
                <QuoteForm />
              </div>
            </div>

            {/* Guidance column */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-mist-border bg-white p-6">
                <h2 className="font-display text-[1.25rem] font-bold text-navy">What to include</h2>
                <dl className="mt-4 space-y-3 text-[0.89rem] leading-[1.6]">
                  {[
                    ['About you', 'Your name, work email, company and role, so we know who we are speaking with.'],
                    ['What you need', 'Select the services that apply, or choose "Not sure yet".'],
                    ['The goal', 'What you want this project to achieve for your business or users.'],
                    ['Current situation', 'Any existing website, application or process this will replace or connect to.'],
                    ['Timing', 'When you would like to begin and any date that matters.'],
                    ['Budget range (optional)', 'A rough range helps us recommend an approach that fits.'],
                    ['Supporting material (optional)', 'Links to documents, designs or examples that explain your idea.'],
                  ].map(([title, desc]) => (
                    <div key={title}>
                      <dt className="font-semibold text-navy">{title}</dt>
                      <dd className="text-blue-grey">{desc}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-2xl border border-mist-border bg-white p-6">
                <h2 className="font-display text-[1.25rem] font-bold text-navy">What happens after you submit</h2>
                <ol className="mt-4 space-y-3 text-[0.89rem] leading-[1.6] text-blue-grey">
                  <li>
                    <strong className="text-navy">1. Review.</strong> We read your request and consider what you are trying to achieve.
                  </li>
                  <li>
                    <strong className="text-navy">2. Clarification.</strong> We may reply with questions or suggest a short call to understand details that affect scope.
                  </li>
                  <li>
                    <strong className="text-navy">3. Estimate.</strong> We prepare an estimate setting out proposed scope, key assumptions, a phased approach and an indicative timeline.
                  </li>
                  <li>
                    <strong className="text-navy">4. Your decision.</strong> You review the estimate, ask questions and decide whether to proceed.
                  </li>
                </ol>
              </div>

              <div className="rounded-2xl border border-mist-border bg-white p-6">
                <h2 className="font-display text-[1.25rem] font-bold text-navy">How we estimate</h2>
                <p className="mt-2.5 text-[0.89rem] leading-[1.65] text-blue-grey">
                  Estimates depend on scope, complexity, integrations, design depth and timeline. We set out our assumptions clearly so you can see what the estimate includes. For larger projects, we often suggest a phased approach with a defined first stage.
                </p>
              </div>

              <div className="rounded-2xl border border-aqua/25 bg-navy p-6 text-white on-dark" data-surface="dark">
                <h2 className="font-display text-[1.15rem] font-bold text-white">Questions before you submit?</h2>
                <p className="mt-2 text-[0.88rem] text-slate-on-dark">
                  If you would rather talk first,{' '}
                  <Link href="/contact" className="font-semibold text-aqua underline underline-offset-2 hover:text-white">
                    contact our team
                  </Link>
                  .
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

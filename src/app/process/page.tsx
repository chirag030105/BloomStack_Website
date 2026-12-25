import React from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Accordion } from '@/components/ui/Accordion';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FinalCtaBanner } from '@/components/ui/FinalCtaBanner';
import { JsonLd } from '@/components/ui/JsonLd';
import { PROCESS_FAQS, PROCESS_STAGES } from '@/content/pages';
import { buildFaqSchema, buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Our Software Development Process | BloomStack',
  description:
    'From discovery to long-term support, see how BloomStack plans, designs, builds, tests and launches software, and what we need from you at each stage.',
  path: '/process',
});

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={buildFaqSchema(PROCESS_FAQS)} />

      <section className="on-dark bg-navy py-16 text-white sm:py-24" data-surface="dark">
        <div className="container-site">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Process', path: '/process' }]} />
          <div className="max-w-3xl">
            <p className="text-eyebrow mb-4 text-aqua">How We Work</p>
            <h1 className="display-page text-white" data-animate="hero-heading">
              Our software development process
            </h1>
            <p className="mt-6 text-[1.1rem] leading-[1.72] text-slate-on-dark" data-animate="hero-copy">
              A clear process keeps projects predictable. Here is how BloomStack moves from first conversation to long-term support, what you receive at each stage and what we need from you.
            </p>
          </div>
        </div>
      </section>

      {/* Six-stage detailed timeline */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="container-site relative">
          <div className="mb-10 hidden md:block" data-animate="media-reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/visuals/process-six-stages.svg"
              alt="Connected six-stage software development timeline from Discovery and Planning to Support and Maintenance"
              width={960}
              height={120}
              loading="lazy"
              className="h-auto w-full"
            />
          </div>

          {/* Desktop scroll-linked progress indicator */}
          <div
            aria-hidden="true"
            className="pointer-events-none mb-8 hidden h-[3px] w-full overflow-hidden rounded-full bg-mist-border lg:block"
          >
            <div
              data-animate="process-progress"
              className="h-full w-full origin-left bg-gradient-to-r from-teal-accessible via-teal to-aqua"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
          <ol className="space-y-6" data-animate="process-track">
            {PROCESS_STAGES.map((stage) => (
              <li
                key={stage.number}
                data-process-step={stage.number}
                className="rounded-2xl border border-mist-border bg-white p-6 shadow-[var(--shadow-subtle)] sm:p-9"
              >
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <span className="inline-flex rounded-md bg-navy px-3 py-1 font-mono text-[0.8rem] font-bold text-aqua">
                      Stage {stage.number}
                    </span>
                    <h2 className="mt-3 font-display text-[1.6rem] font-bold leading-tight text-navy">
                      {stage.title}
                    </h2>
                    <p className="mt-3 text-[0.95rem] font-medium text-teal-accessible">
                      {stage.purpose}
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-3 lg:col-span-8">
                    <div>
                      <h3 className="font-display text-[0.85rem] font-bold uppercase tracking-[0.05em] text-navy">
                        What happens
                      </h3>
                      <p className="mt-2 text-[0.92rem] leading-[1.68] text-blue-grey">
                        {stage.whatHappens}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-display text-[0.85rem] font-bold uppercase tracking-[0.05em] text-navy">
                        What you receive
                      </h3>
                      <p className="mt-2 text-[0.92rem] leading-[1.68] text-blue-grey">
                        {stage.whatYouReceive}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-display text-[0.85rem] font-bold uppercase tracking-[0.05em] text-navy">
                        What we need from you
                      </h3>
                      <p className="mt-2 text-[0.92rem] leading-[1.68] text-blue-grey">
                        {stage.whatWeNeed}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Process FAQs */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeader eyebrow="FAQ" title="Frequently asked questions" />
            </div>
            <div className="lg:col-span-8">
              <Accordion items={PROCESS_FAQS} />
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner
        title="Ready to begin with discovery?"
        description="Tell us about your project goals and we will outline a sensible first step."
        primaryLabel="Start Your Project"
        primaryHref="/get-a-quote"
        secondaryLabel="Talk to Our Team"
        secondaryHref="/contact"
      />
    </>
  );
}

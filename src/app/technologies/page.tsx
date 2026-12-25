import React from 'react';
import { Check } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FinalCtaBanner } from '@/components/ui/FinalCtaBanner';
import { TECHNOLOGY_CATEGORIES } from '@/content/pages';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Technologies & Development Stack | BloomStack',
  description:
    'How BloomStack evaluates and chooses technologies across frontend, backend, databases, cloud deployment, AI automation, design and security.',
  path: '/technologies',
});

export default function TechnologiesPage() {
  return (
    <>
      <section className="on-dark bg-navy py-16 text-white sm:py-24" data-surface="dark">
        <div className="container-site">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Technologies', path: '/technologies' }]} />
          <div className="max-w-3xl">
            <p className="text-eyebrow mb-4 text-aqua">Engineering Architecture</p>
            <h1 className="display-page text-white" data-animate="hero-heading">
              Technologies and the thinking behind our stack
            </h1>
            <p className="mt-6 text-[1.1rem] leading-[1.72] text-slate-on-dark" data-animate="hero-copy">
              Technology choices affect how fast a product can be built, how well it performs, how much it costs to run and how easy it is to change. We choose each tool for a reason, and we are happy to explain it.
            </p>
          </div>
        </div>
      </section>

      {/* How we choose + conceptual 7-layer stack diagram */}
      <section className="bg-mist py-16 sm:py-20">
        <div className="container-site space-y-8">
          <div className="max-w-3xl rounded-2xl border border-mist-border bg-white p-7 shadow-[var(--shadow-subtle)] sm:p-9" data-animate="fade-up">
            <p className="text-eyebrow mb-3 text-teal-accessible">Selection Principles</p>
            <h2 className="heading-section text-navy">How we choose technology</h2>
            <p className="mt-4 text-[1.03125rem] leading-[1.75] text-blue-grey">
              We begin with your requirements: expected users, data, integrations, security needs, budget and the skills of the team who will maintain the product. We favor proven, well-supported tools for core systems and introduce newer technology only where it offers a clear benefit. We also consider hiring and long-term maintenance, because a clever choice that no one can support is not a good choice.
            </p>
          </div>
          <div data-animate="media-reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/visuals/tech-seven-layers.svg"
              alt="Conceptual seven-layer software stack covering Frontend, Backend APIs, Databases, Cloud and DevOps, optional AI and Automation, Design and Handoff, and Quality and Security"
              width={880}
              height={280}
              loading="lazy"
              className="h-auto w-full rounded-2xl border border-navy/10 shadow-[var(--shadow-card)]"
            />
          </div>
        </div>
      </section>

      {/* Seven neutral technology categories (confirmed tools rendered only when verified) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-site">
          <SectionHeader
            eyebrow="Capabilities by Layer"
            title="Seven layers of a dependable software stack"
            description="Specific frameworks and cloud tools are selected per engagement and confirmed during discovery."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2" data-animate="stagger-grid">
            {TECHNOLOGY_CATEGORIES.map((category, idx) => (
              <article
                key={category.id}
                className="rounded-2xl border border-mist-border bg-mist/60 p-6 sm:p-7"
              >
                <span className="font-mono text-[0.78rem] font-bold text-teal-accessible">
                  Layer 0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-[1.35rem] font-bold text-navy">
                  {category.title}
                </h3>
                <p className="mt-2.5 text-[0.96rem] leading-[1.68] text-blue-grey">
                  {category.description}
                </p>

                <p className="mt-4 text-[0.88rem] text-navy">
                  <strong className="font-semibold">Used for:</strong>{' '}
                  <span className="text-blue-grey">{category.usedFor}</span>
                </p>

                {category.confirmedTools.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.confirmedTools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-navy px-2.5 py-1 text-[0.8rem] font-medium text-aqua"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                )}

                <ul className="mt-5 space-y-2 border-t border-mist-border pt-4 text-[0.9rem] text-blue-grey">
                  {category.selectionCriteria.map((criterion) => (
                    <li key={criterion} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-accessible" aria-hidden="true" />
                      <span>{criterion}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Existing technology */}
      <section className="bg-mist py-16 sm:py-20">
        <div className="container-site">
          <div className="max-w-3xl" data-animate="fade-up">
            <h2 className="heading-section text-navy">Working with your existing technology</h2>
            <p className="mt-4 text-[1.03125rem] leading-[1.75] text-blue-grey">
              You do not have to start from scratch. We can build alongside your current systems, extend them or plan a gradual migration, and we will tell you where an existing choice is working well and where it is holding you back.
            </p>
          </div>
        </div>
      </section>

      <FinalCtaBanner
        title="Planning a technical architecture or migration?"
        description="Tell us what you are running today and what needs to change."
        primaryLabel="Discuss Your Project"
        primaryHref="/contact"
        secondaryLabel="See Our Process"
        secondaryHref="/process"
      />
    </>
  );
}

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { FinalCtaBanner } from '@/components/ui/FinalCtaBanner';
import { IndustryBadge } from '@/components/visuals/IndustryBadge';
import { INDUSTRIES } from '@/content/industries';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Industries We Build Software For | BloomStack',
  description:
    'BloomStack builds software for healthcare, education, finance, e-commerce, real estate, manufacturing, startups and enterprises. Explore solutions by sector.',
  path: '/industries',
});

export default function IndustriesPage() {
  return (
    <>
      <section className="on-dark bg-navy py-16 text-white sm:py-24" data-surface="dark">
        <div className="container-site">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }]} />
          <div className="max-w-3xl">
            <p className="text-eyebrow mb-4 text-aqua">Industries</p>
            <h1 className="display-page text-white" data-animate="hero-heading">
              Industries we build software for
            </h1>
            <p className="mt-6 text-[1.1rem] leading-[1.72] text-slate-on-dark" data-animate="hero-copy">
              Every industry has its own workflows, regulations and expectations. This page describes the kinds of solutions BloomStack can design and build for each, and how we approach the specific demands of each sector.
            </p>
          </div>

          {/* Anchor jump links */}
          <nav aria-label="Jump to industry" className="mt-8 flex flex-wrap gap-2">
            {INDUSTRIES.map((industry) => (
              <a
                key={industry.id}
                href={`#${industry.id}`}
                className="rounded-full border border-white/20 bg-navy-elevated px-3.5 py-1.5 text-[0.84rem] font-medium text-slate-on-dark transition-colors hover:border-aqua hover:text-aqua"
              >
                {industry.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-24">
        <div className="container-site grid gap-6 md:grid-cols-2" data-animate="stagger-grid">
          {INDUSTRIES.map((industry, idx) => (
            <article
              key={industry.id}
              id={industry.id}
              className="group scroll-mt-24 rounded-2xl border border-mist-border bg-white p-7 shadow-[var(--shadow-subtle)] transition-colors hover:border-teal/40 sm:p-8"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <IndustryBadge id={industry.id} size="md" />
                  <span className="font-mono text-[0.78rem] font-bold text-teal-accessible">
                    0{idx + 1}
                  </span>
                </div>
                <span className="rounded-full bg-mist px-3 py-1 text-[0.72rem] font-medium text-blue-grey">
                  Sector capability
                </span>
              </div>
              <h2 className="mt-3 font-display text-[1.6rem] font-bold text-navy">
                {industry.name}
              </h2>
              <p className="mt-3 text-[0.98rem] leading-[1.7] text-blue-grey">
                {industry.overview}
              </p>

              <div className="mt-6 space-y-4 border-t border-mist-border pt-5 text-[0.93rem] leading-[1.68]">
                <div>
                  <h3 className="font-display text-[0.85rem] font-bold uppercase tracking-[0.05em] text-navy">
                    What we can build
                  </h3>
                  <p className="mt-1 text-blue-grey">{industry.whatWeCanBuild}</p>
                </div>
                <div>
                  <h3 className="font-display text-[0.85rem] font-bold uppercase tracking-[0.05em] text-navy">
                    What we consider
                  </h3>
                  <p className="mt-1 text-blue-grey">{industry.whatWeConsider}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-mist-border pt-5">
                {industry.relevantServices.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    className="inline-flex items-center gap-1 rounded-md bg-mist px-3 py-1.5 text-[0.82rem] font-semibold text-teal-accessible transition-colors hover:bg-navy hover:text-aqua"
                  >
                    {svc.label}
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCtaBanner
        title="Don't see your industry?"
        description="Many of our approaches apply across sectors. If your business has distinctive requirements, tell us about them, and we will discuss what is possible."
        primaryLabel="Discuss Your Project"
        primaryHref="/contact"
        secondaryLabel="Explore Our Capabilities"
        secondaryHref="/services"
      />
    </>
  );
}

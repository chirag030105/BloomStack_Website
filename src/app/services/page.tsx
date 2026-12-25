import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Accordion } from '@/components/ui/Accordion';
import { FinalCtaBanner } from '@/components/ui/FinalCtaBanner';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ServiceVisual } from '@/components/visuals/ServiceVisual';
import { SERVICES } from '@/content/services';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Software Development Services | BloomStack',
  description:
    "Explore BloomStack's six core services: web development, UI/UX design, custom software, CRM and ERP, AI automation and digital product development.",
  path: '/services',
});

const OVERVIEW_FAQS = [
  {
    question: 'How do I know which service I need?',
    answer:
      'Begin with the problem. If you need a new public presence, start with web development. If users struggle with an existing product, begin with UX. If your team works around its tools, consider custom software or a CRM or ERP system. We will help you decide during an initial conversation.',
  },
  {
    question: 'Can I combine several services?',
    answer:
      'Yes. Most larger projects do. Combining design, engineering and automation under one team keeps decisions consistent.',
  },
  {
    question: 'Can you take on part of a project?',
    answer:
      'Yes, where it makes sense. We can contribute design, a specific module, an integration or an audit alongside your existing team.',
  },
];

export default function ServicesOverviewPage() {
  return (
    <>
      <section className="on-dark bg-navy py-16 text-white sm:py-24" data-surface="dark">
        <div className="container-site">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]} />
          <div className="max-w-3xl">
            <p className="text-eyebrow mb-4 text-aqua">Our Services</p>
            <h1 className="display-page text-white" data-animate="hero-heading">
              Software development services designed around your business
            </h1>
            <p className="mt-6 text-[1.1rem] leading-[1.72] text-slate-on-dark" data-animate="hero-copy">
              BloomStack brings together web development, interface design, custom software, business systems, AI automation and product engineering. You can engage us for a single service or for a full journey from idea to launch.
            </p>
            <p className="mt-3 text-[1rem] leading-[1.7] text-slate-on-dark/90" data-animate="hero-copy">
              Each service below is led by the same principle: start with the business outcome, then build the right technology to achieve it.
            </p>
          </div>
        </div>
      </section>

      {/* Six detailed service bands */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="container-site space-y-12" data-animate="stagger-grid">
          {SERVICES.map((service, index) => (
            <article
              key={service.slug}
              className="rounded-2xl border border-mist-border bg-white p-6 shadow-[var(--shadow-subtle)] sm:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-7">
                  <p className="font-mono text-[0.78rem] font-bold uppercase tracking-[0.06em] text-teal-accessible">
                    Service 0{index + 1}
                  </p>
                  <h2 className="mt-2 font-display text-[1.75rem] font-bold leading-tight text-navy sm:text-[2rem]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-[1.03125rem] leading-[1.7] text-blue-grey">
                    {service.overviewPageSummary.intro}
                  </p>

                  <div className="mt-7 grid gap-6 sm:grid-cols-2">
                    <div>
                      <h3 className="font-display text-[0.95rem] font-bold text-navy">
                        Challenges we address
                      </h3>
                      <ul className="mt-3 space-y-2 text-[0.9rem] text-blue-grey">
                        {service.overviewPageSummary.challenges.map((c) => (
                          <li key={c} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-display text-[0.95rem] font-bold text-navy">
                        Main capabilities
                      </h3>
                      <ul className="mt-3 space-y-2 text-[0.9rem] text-blue-grey">
                        {service.overviewPageSummary.capabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-accessible" aria-hidden="true" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <p className="mt-6 rounded-lg bg-mist px-4 py-3 text-[0.92rem] text-navy">
                    <strong className="font-semibold">Business benefits:</strong>{' '}
                    <span className="text-blue-grey">{service.overviewPageSummary.benefits}</span>
                  </p>

                  <Link
                    href={service.href}
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-teal-accessible px-5 py-3 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-teal-hover"
                  >
                    {service.overviewPageSummary.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="lg:col-span-5">
                  <ServiceVisual kind={service.visualKind} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Not sure where to start */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Guidance"
                title="Not sure where to start?"
                description="Many projects involve more than one service. A new product, for example, may need design, web development and later an automation layer. Tell us what you are trying to achieve, and we will help you define the right combination."
              />
            </div>
            <div className="lg:col-span-7">
              <Accordion items={OVERVIEW_FAQS} />
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner
        title="Ready to find the right combination of services?"
        description="Share your goals and constraints. We will recommend a practical starting point."
        primaryLabel="Get a Project Estimate"
        primaryHref="/get-a-quote"
        secondaryLabel="Talk to Our Team"
        secondaryHref="/contact"
      />
    </>
  );
}

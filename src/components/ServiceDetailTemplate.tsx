import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Accordion } from '@/components/ui/Accordion';
import { FinalCtaBanner } from '@/components/ui/FinalCtaBanner';
import { JsonLd } from '@/components/ui/JsonLd';
import { ServiceVisual } from '@/components/visuals/ServiceVisual';
import { getServiceBySlug, type ServiceItem } from '@/content/services';
import { getPublishedProjects } from '@/content/portfolio';
import { buildFaqSchema, buildServiceSchema } from '@/lib/seo';

interface ServiceDetailTemplateProps {
  service: ServiceItem;
}

export function ServiceDetailTemplate({ service }: ServiceDetailTemplateProps) {
  const relatedServices = service.relatedServiceSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceItem => Boolean(item));

  const relatedProjects = getPublishedProjects().filter((p) =>
    p.services.includes(service.slug)
  );

  // Vary hero and solutions layout subtly across services so pages feel distinct within one system
  const visualLeftHero = service.visualKind === 'uiux' || service.visualKind === 'crm-erp' || service.visualKind === 'product';
  const solutionsThreeCol = service.solutions.length >= 5;

  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: service.title,
          description: service.metaDescription,
          path: service.href,
        })}
      />
      <JsonLd data={buildFaqSchema(service.faqs)} />

      {/* Hero */}
      <section className="on-dark relative overflow-hidden bg-navy py-16 text-white sm:py-24" data-surface="dark">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-site relative">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Services', path: '/services' },
              { name: service.title, path: service.href },
            ]}
          />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className={`lg:col-span-7 ${visualLeftHero ? 'lg:order-2' : ''}`}>
              <p className="text-eyebrow mb-3 text-aqua">{service.shortTitle}</p>
              <h1 className="display-page text-white" data-animate="hero-heading">
                {service.h1}
              </h1>
              <p className="mt-5 max-w-2xl text-[1.1rem] leading-[1.7] text-slate-on-dark" data-animate="hero-copy">
                {service.heroIntro}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row" data-animate="hero-ctas">
                <ButtonLink href="/get-a-quote" variant="primary-dark" size="lg" magnetic>
                  {service.heroCtaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/contact" variant="secondary-dark" size="lg">
                  Talk to Our Team
                </ButtonLink>
              </div>
            </div>
            <div className={`lg:col-span-5 ${visualLeftHero ? 'lg:order-1' : ''}`}>
              <ServiceVisual kind={service.visualKind} />
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Challenges */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7" data-animate="fade-up">
              <h2 className="heading-section text-navy">{service.overviewIntro}</h2>
              <div className="mt-5 space-y-4 text-[1.03125rem] leading-[1.75] text-blue-grey">
                {service.overviewBody.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5" data-animate="fade-up">
              <div className="rounded-2xl border border-mist-border bg-white p-6 shadow-[var(--shadow-subtle)] sm:p-7">
                <h2 className="font-display text-[1.3rem] font-bold text-navy">
                  {service.challengesTitle}
                </h2>
                <ul className="mt-5 space-y-3 text-[0.95rem] text-blue-grey">
                  {service.challenges.map((challenge) => (
                    <li key={challenge} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <SectionHeader eyebrow="Solutions" title={service.solutionsTitle} />
          <div
            className={`mt-12 grid gap-6 ${solutionsThreeCol ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'}`}
            data-animate="stagger-grid"
          >
            {service.solutions.map((solution, idx) => (
              <article
                key={solution.title}
                className="rounded-2xl border border-mist-border bg-mist/60 p-6 transition-colors hover:border-teal/40 sm:p-7"
              >
                <span className="font-mono text-[0.78rem] font-bold text-teal-accessible">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-[1.28rem] font-bold text-navy">
                  {solution.title}
                </h3>
                <p className="mt-2.5 text-[0.96rem] leading-[1.7] text-blue-grey">
                  {solution.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities & Benefits */}
      <section className="on-dark bg-navy py-20 text-white sm:py-24" data-surface="dark">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7" data-animate="fade-up">
              <p className="text-eyebrow mb-3 text-aqua">Scope</p>
              <h2 className="heading-section text-white">{service.capabilitiesTitle}</h2>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {service.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-navy-elevated px-4 py-3 text-[0.93rem] text-slate-on-dark"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-aqua" aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5" data-animate="fade-up">
              <div className="rounded-2xl border border-aqua/20 bg-navy-elevated p-7">
                <p className="text-eyebrow mb-2 text-aqua">Value</p>
                <h2 className="font-display text-[1.5rem] font-bold text-white">
                  {service.benefitsTitle}
                </h2>
                <ul className="mt-5 space-y-3 text-[0.95rem] text-slate-on-dark">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-aqua" aria-hidden="true" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach & Technology principles */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7" data-animate="fade-up">
              <h2 className="heading-section text-navy">{service.approachTitle}</h2>
              <div className="mt-5 space-y-4 text-[1.02rem] leading-[1.72] text-blue-grey">
                {service.approachParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {service.approachLink && (
                <Link
                  href={service.approachLink.href}
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-teal-accessible hover:text-navy"
                >
                  {service.approachLink.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}

              {service.extraSection && (
                <div className="mt-8 rounded-2xl border border-teal/30 bg-white p-6">
                  <h3 className="font-display text-[1.2rem] font-bold text-navy">
                    {service.extraSection.title}
                  </h3>
                  <p className="mt-2.5 text-[0.96rem] leading-[1.7] text-blue-grey">
                    {service.extraSection.body}
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-5" data-animate="fade-up">
              <div className="rounded-2xl border border-mist-border bg-white p-6 sm:p-7">
                <h2 className="font-display text-[1.35rem] font-bold text-navy">
                  {service.technologyNoteTitle}
                </h2>
                <div className="mt-4 space-y-3 text-[0.95rem] leading-[1.7] text-blue-grey">
                  {service.technologyNoteParagraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <Link
                  href="/technologies"
                  className="mt-5 inline-flex items-center gap-1.5 text-[0.92rem] font-semibold text-teal-accessible hover:text-navy"
                >
                  Explore our technologies
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries & Why choose BloomStack */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7" data-animate="fade-up">
              <h2 className="heading-section text-navy">{service.industriesTitle}</h2>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {service.industries.map((ind) => (
                  <div key={ind.sector} className="rounded-xl border border-mist-border bg-mist/60 p-4">
                    <h3 className="font-display text-[1.02rem] font-bold text-navy">{ind.sector}</h3>
                    <p className="mt-1.5 text-[0.9rem] leading-relaxed text-blue-grey">{ind.detail}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/industries"
                className="mt-5 inline-flex items-center gap-1.5 font-semibold text-teal-accessible hover:text-navy"
              >
                Browse industries
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-5" data-animate="fade-up">
              <h2 className="font-display text-[1.5rem] font-bold text-navy">{service.whyTitle}</h2>
              <div className="mt-6 space-y-5">
                {service.whyPoints.map((pt) => (
                  <div key={pt.title} className="border-l-2 border-teal pl-4">
                    <p className="font-display text-[1.05rem] font-bold text-navy">{pt.title}</p>
                    <p className="mt-1 text-[0.94rem] leading-[1.65] text-blue-grey">{pt.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related projects — shown only when genuine published projects exist */}
      {relatedProjects.length > 0 && (
        <section className="bg-mist py-16">
          <div className="container-site">
            <h2 className="heading-section text-navy">Related projects</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedProjects.map((project) => (
                <article key={project.slug} className="rounded-2xl border border-mist-border bg-white p-6">
                  <span className="inline-block rounded-full bg-navy px-3 py-1 text-[0.72rem] font-semibold text-aqua">
                    {project.type}
                  </span>
                  <h3 className="mt-3 font-display text-[1.2rem] font-bold text-navy">{project.title}</h3>
                  <p className="mt-2 text-[0.92rem] text-blue-grey">{project.summary}</p>
                  <Link
                    href={`/our-work/${project.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-teal-accessible hover:text-navy"
                  >
                    Read case study
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related services */}
      <section className="bg-mist py-16 sm:py-20">
        <div className="container-site">
          <SectionHeader eyebrow="Explore More" title="Related services" />
          <div className="mt-8 grid gap-5 md:grid-cols-3" data-animate="stagger-grid">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={rel.href}
                className="group rounded-2xl border border-mist-border bg-white p-6 transition-all hover:border-teal/40 hover:shadow-[var(--shadow-card)]"
              >
                <h3 className="font-display text-[1.15rem] font-bold text-navy group-hover:text-teal-accessible">
                  {rel.title}
                </h3>
                <p className="mt-2 text-[0.9rem] leading-[1.6] text-blue-grey">{rel.homeSummary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-teal-accessible">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeader eyebrow="FAQ" title="Frequently asked questions" />
            </div>
            <div className="lg:col-span-8">
              <Accordion items={service.faqs} />
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner
        title={service.finalCtaTitle}
        description={service.finalCtaBody}
        primaryLabel="Get a Project Estimate"
        primaryHref="/get-a-quote"
        secondaryLabel="Talk to Our Team"
        secondaryHref="/contact"
      />
    </>
  );
}

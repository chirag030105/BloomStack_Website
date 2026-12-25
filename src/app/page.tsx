import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Code2,
  Compass,
  Cpu,
  Database,
  Layers,
  Layout,
  Rocket,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Accordion } from '@/components/ui/Accordion';
import { FinalCtaBanner } from '@/components/ui/FinalCtaBanner';
import { JsonLd } from '@/components/ui/JsonLd';
import { HomeHeroVideo } from '@/components/visuals/HomeHeroVideo';
import { ServiceVisual } from '@/components/visuals/ServiceVisual';
import { IndustryBadge } from '@/components/visuals/IndustryBadge';
import { SERVICES } from '@/content/services';
import { INDUSTRIES } from '@/content/industries';
import {
  HOME_EXPERTISE,
  HOME_FAQS,
  HOME_OUTCOMES,
  HOME_WHY_POINTS,
  PROCESS_STAGES,
} from '@/content/pages';
import { getPublishedProjects } from '@/content/portfolio';
import { SITE_CONFIG } from '@/content/site-config';
import {
  buildFaqSchema,
  buildMetadata,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'BloomStack | Custom Software & Web Development Company',
  description:
    'BloomStack designs and builds websites, web applications, custom software, CRM and ERP systems and AI automation for businesses ready to grow.',
  path: '/',
});

const SERVICE_ICONS = {
  web: Code2,
  uiux: Layout,
  custom: Layers,
  'crm-erp': Database,
  ai: Sparkles,
  product: Rocket,
} as const;

export default function HomePage() {
  const publishedProjects = getPublishedProjects();

  return (
    <>
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd data={buildWebSiteSchema()} />
      <JsonLd data={buildFaqSchema(HOME_FAQS)} />

      {/* 1. HERO — Video background with the laptop framed on the right */}
      <section
        className="home-hero on-dark relative overflow-hidden bg-navy-deep text-white"
        data-surface="dark"
      >
        <HomeHeroVideo />

        <div className="container-site relative z-10">
            <div className="home-hero-copy">
              <p
                className="text-eyebrow mb-5 inline-flex items-center gap-2 rounded-full border border-aqua/30 bg-navy-elevated/80 px-3.5 py-1.5 text-aqua"
                data-animate="hero-copy"
              >
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                BloomStack · {SITE_CONFIG.tagline}
              </p>

              <h1
                className="display-hero max-w-[16ch] text-white"
                data-animate="hero-heading"
              >
                Software built to grow as your business does.
              </h1>

              <p
                className="mt-6 max-w-2xl text-[1.09375rem] leading-[1.7] text-slate-on-dark sm:text-[1.15rem]"
                data-animate="hero-copy"
              >
                BloomStack is a software development company. We design and engineer websites, web applications, custom business software, CRM and ERP platforms, and practical AI automation, all built around the way your business actually works.
              </p>

              <div
                className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
                data-animate="hero-ctas"
              >
                <ButtonLink href="/get-a-quote" variant="primary-dark" size="lg" magnetic>
                  Start Your Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/services" variant="secondary-dark" size="lg">
                  Explore Our Capabilities
                </ButtonLink>
              </div>
            </div>

        </div>
      </section>

      {/* 2. BUSINESS-FIRST INTRO — Mist White editorial two-column */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5" data-animate="section-header">
              <p className="text-eyebrow mb-3 text-teal-accessible">Our approach</p>
              <h2 className="heading-section text-navy">
                Technology that starts with your business
              </h2>
            </div>

            <div className="space-y-5 lg:col-span-7" data-animate="fade-up">
              <p className="text-[1.1rem] leading-[1.75] text-navy/90">
                Most software problems begin as business problems. A process has outgrown its spreadsheets. A customer journey loses people halfway through. An idea needs to become something real people can use.
              </p>
              <p className="text-[1.03125rem] leading-[1.75] text-blue-grey">
                BloomStack exists to solve problems like these with careful thinking and careful engineering. We bring software development, product design and automation together in one team, so the people shaping your interface are in the same conversation as the people building your backend. The result is software that feels coherent, performs reliably and can evolve with you.
              </p>
              <div className="pt-2" data-animate="media-reveal">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/visuals/business-first-flow.svg"
                  alt="Diagram connecting a business goal to UI/UX design, engineering, and practical automation to build growth-ready software"
                  width={640}
                  height={240}
                  loading="lazy"
                  className="h-auto w-full rounded-2xl border border-navy/10 shadow-[var(--shadow-card)]"
                />
              </div>
              <div className="grid gap-4 pt-1 sm:grid-cols-3">
                {[
                  { icon: Layout, label: 'Design & UX', note: 'Clear interfaces and flows' },
                  { icon: Code2, label: 'Engineering', note: 'Maintainable systems' },
                  { icon: Workflow, label: 'Automation', note: 'Applied where useful' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-mist-border bg-white p-4 shadow-[var(--shadow-subtle)]"
                  >
                    <item.icon className="mb-2 h-5 w-5 text-teal-accessible" aria-hidden="true" />
                    <p className="font-display text-[0.95rem] font-bold text-navy">{item.label}</p>
                    <p className="mt-0.5 text-[0.84rem] text-blue-grey">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SIX CORE SERVICES — Asymmetric alternating showcase (no repetitive uniform cards) */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-site">
          <SectionHeader
            eyebrow="Capabilities"
            title="Six services, one joined-up team"
            description="Every engagement begins with one question: what does this need to achieve for your business? From there, we combine the design, engineering and automation expertise the work calls for."
          />

          <div className="mt-14 space-y-6" data-animate="stagger-grid">
            {SERVICES.map((service, index) => {
              const Icon = SERVICE_ICONS[service.visualKind];
              const reverse = index % 2 === 1;
              return (
                <article
                  key={service.slug}
                  data-tilt-card="true"
                  className="group grid items-center gap-8 rounded-2xl border border-mist-border bg-mist/60 p-6 transition-[border-color,background-color,box-shadow] duration-300 hover:border-teal/40 hover:bg-mist hover:shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-12 lg:gap-10"
                >
                  <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                    <div className="mb-3 flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-aqua">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[0.8rem] font-semibold text-teal-accessible">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="heading-card text-navy">{service.title}</h3>
                    <p className="mt-3 text-[1rem] leading-[1.7] text-blue-grey">
                      {service.homeSummary}
                    </p>
                    <Link
                      href={service.href}
                      className="mt-5 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-teal-accessible transition-colors hover:text-navy"
                    >
                      {service.homeLinkLabel}
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                  <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                    <ServiceVisual kind={service.visualKind} compact />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE BLOOMSTACK — Deep Navy editorial index list */}
      <section className="on-dark bg-navy py-20 text-white sm:py-28" data-surface="dark">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeader
                eyebrow="Why BloomStack"
                title="Why businesses choose BloomStack"
                surface="dark"
              />
            </div>

            <div className="divide-y divide-white/10 lg:col-span-8" data-animate="stagger-grid">
              {HOME_WHY_POINTS.map((point, idx) => (
                <div key={point.title} className="grid gap-3 py-6 first:pt-0 sm:grid-cols-12 sm:gap-6">
                  <span className="font-mono text-[0.84rem] font-semibold text-aqua sm:col-span-1">
                    0{idx + 1}
                  </span>
                  <div className="sm:col-span-11">
                    <h3 className="font-display text-[1.25rem] font-semibold text-white">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-[0.98rem] leading-[1.7] text-slate-on-dark">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5 & 6. OUR EXPERTISE + TECHNOLOGIES — Asymmetric light split */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7" data-animate="fade-up">
              <p className="text-eyebrow mb-3 text-teal-accessible">Full Lifecycle</p>
              <h2 className="heading-section text-navy">Our expertise</h2>
              <p className="mt-4 text-[1.03125rem] leading-[1.7] text-blue-grey">
                BloomStack&apos;s work covers the full life of a digital product: strategy, design, engineering, quality assurance, launch and ongoing support.
              </p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {HOME_EXPERTISE.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-mist-border bg-white p-4 text-[0.9375rem] leading-snug text-navy"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-accessible" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5" data-animate="fade-up">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-navy/10 bg-navy p-7 text-white shadow-[var(--shadow-elevated)] on-dark sm:p-8" data-surface="dark">
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy-elevated text-aqua">
                    <Cpu className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-display text-[1.6rem] font-bold leading-tight text-white">
                    Technologies chosen for fit, not fashion
                  </h2>
                  <p className="mt-4 text-[0.98rem] leading-[1.7] text-slate-on-dark">
                    We select technologies according to what a project needs: modern frameworks for fast, accessible interfaces; dependable backend languages and databases; cloud infrastructure that scales sensibly; and AI tooling where it adds real value.
                  </p>
                </div>
                <div className="mt-8 border-t border-white/10 pt-6">
                  <Link
                    href="/technologies"
                    className="inline-flex items-center gap-2 font-semibold text-aqua transition-colors hover:text-white"
                  >
                    See our technologies
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DEVELOPMENT PROCESS — Ordered 6-stage track */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Process"
              title="A development process built for clarity"
              description="Good software comes from a process you can see and understand. Our approach moves through six stages, each with a clear purpose."
            />
            <Link
              href="/process"
              className="inline-flex shrink-0 items-center gap-2 font-semibold text-teal-accessible transition-colors hover:text-navy"
            >
              See how we work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 hidden md:block" data-animate="media-reveal">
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

          <ol
            className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
            data-animate="process-track"
          >
            {PROCESS_STAGES.map((stage) => (
              <li
                key={stage.number}
                data-process-step={stage.number}
                className="relative rounded-2xl border border-mist-border bg-mist/60 p-6 transition-colors hover:border-teal/40"
              >
                <span className="inline-flex items-center rounded-md bg-navy px-2.5 py-1 font-mono text-[0.78rem] font-bold text-aqua">
                  Stage {stage.number}
                </span>
                <h3 className="mt-4 font-display text-[1.18rem] font-semibold text-navy">
                  {stage.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-[1.65] text-blue-grey">
                  {stage.shortSummary}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. INDUSTRIES — Compact horizontal ledger grid */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Sectors"
              title="Industries we build for"
              description="Capabilities shaped around the workflows, privacy expectations and operational demands of eight core sectors."
            />
            <Link
              href="/industries"
              className="inline-flex shrink-0 items-center gap-2 font-semibold text-teal-accessible transition-colors hover:text-navy"
            >
              Explore industries
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div
            className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-mist-border bg-mist-border sm:grid-cols-2 lg:grid-cols-4"
            data-animate="stagger-grid"
          >
            {INDUSTRIES.map((industry) => (
              <Link
                key={industry.id}
                href={`/industries#${industry.id}`}
                className="group bg-white p-6 transition-colors hover:bg-teal-soft/40"
              >
                <div className="mb-3.5">
                  <IndustryBadge id={industry.id} size="sm" />
                </div>
                <h3 className="font-display text-[1.1rem] font-bold text-navy group-hover:text-teal-accessible">
                  {industry.name}
                </h3>
                <p className="mt-2 text-[0.9rem] leading-[1.6] text-blue-grey">
                  {industry.homeSummary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. SELECTED WORK — Rendered ONLY when real authorized projects exist */}
      {publishedProjects.length > 0 && (
        <section className="bg-white py-20 sm:py-24">
          <div className="container-site">
            <SectionHeader
              eyebrow="Portfolio"
              title="Selected work"
              description="Published projects clearly labeled as Client Project, Internal Product, or Demonstration Project."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-3" data-animate="stagger-grid">
              {publishedProjects.slice(0, 3).map((project) => (
                <article
                  key={project.slug}
                  className="rounded-2xl border border-mist-border bg-mist p-6"
                >
                  <span className="inline-block rounded-full bg-navy px-3 py-1 text-[0.72rem] font-semibold text-aqua">
                    {project.type}
                  </span>
                  <h3 className="mt-4 font-display text-[1.25rem] font-bold text-navy">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[0.94rem] text-blue-grey">{project.summary}</p>
                  <Link
                    href={`/our-work/${project.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-teal-accessible hover:text-navy"
                  >
                    View project
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. WHAT GOOD SOFTWARE CHANGES — Crisp 4-pillar outcome band */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <SectionHeader eyebrow="Outcomes" title="What good software changes" />
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4" data-animate="stagger-grid">
            {HOME_OUTCOMES.map((outcome) => (
              <div key={outcome.title} className="border-t-2 border-teal pt-5">
                <h3 className="font-display text-[1.2rem] font-bold text-navy">
                  {outcome.title}
                </h3>
                <p className="mt-2.5 text-[0.95rem] leading-[1.68] text-blue-grey">
                  {outcome.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. TESTIMONIALS — Intentionally hidden until genuine permissioned quotes exist */}
      {SITE_CONFIG.testimonials.length > 0 && (
        <section className="bg-mist-tint py-20">
          <div className="container-site">
            <SectionHeader eyebrow="Client Feedback" title="Testimonials" />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {SITE_CONFIG.testimonials.map((t) => (
                <figure key={t.authorName} className="rounded-2xl border border-mist-border bg-white p-6">
                  <blockquote className="text-[1rem] leading-[1.7] text-navy">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 text-[0.875rem] text-blue-grey">
                    <span className="font-semibold text-navy">{t.authorName}</span> — {t.authorRole}, {t.company}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 12. FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeader
                eyebrow="FAQ"
                title="Frequently asked questions"
                description="Straightforward answers about what we build and how to get started."
              />
              <div className="mt-6">
                <Link
                  href="/faq"
                  className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-teal-accessible hover:text-navy"
                >
                  View all FAQs
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-8">
              <Accordion items={HOME_FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* 13. FINAL CTA */}
      <FinalCtaBanner
        title="Have an idea, a bottleneck or a system that needs rethinking?"
        description="Tell us what you are trying to achieve. We will help you work out what to build, how to build it and where to begin."
        primaryLabel="Start Your Project"
        primaryHref="/get-a-quote"
        secondaryLabel="Talk to Our Team"
        secondaryHref="/contact"
      />
    </>
  );
}

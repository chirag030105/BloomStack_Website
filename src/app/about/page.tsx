import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Compass, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FinalCtaBanner } from '@/components/ui/FinalCtaBanner';
import { ABOUT_DIFFERENTIATORS, ABOUT_VALUES } from '@/content/pages';
import { SITE_CONFIG } from '@/content/site-config';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'About BloomStack | Software Development Company',
  description:
    'Learn how BloomStack approaches software development: business-first thinking, thoughtful design and engineering built to scale with you.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <section className="on-dark bg-navy py-16 text-white sm:py-24" data-surface="dark">
        <div className="container-site">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]} />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-eyebrow mb-4 text-aqua">About BloomStack</p>
              <h1 className="display-page text-white" data-animate="hero-heading">
                Technology shaped by the way businesses actually work
              </h1>
              <p className="mt-6 text-[1.1rem] leading-[1.72] text-slate-on-dark" data-animate="hero-copy">
                BloomStack is a software development and digital technology company. We design and build websites, web applications, custom software, CRM and ERP platforms and AI-driven automation for organizations that want their technology to do more than simply keep up.
              </p>
            </div>
            <div className="lg:col-span-5" data-animate="media-reveal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/visuals/about-foundation-stack.svg"
                alt="Isometric layered diagram showing maintainable architecture supporting design and engineering, topped by clarity, purpose, and business growth"
                width={560}
                height={360}
                className="h-auto w-full rounded-2xl border border-aqua/20 shadow-[var(--shadow-dark)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our conviction + Vision & Mission */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6" data-animate="fade-up">
              <p className="text-eyebrow mb-3 text-teal-accessible">Our Perspective</p>
              <h2 className="heading-section text-navy">Why we build this way</h2>
              <p className="mt-5 text-[1.0625rem] leading-[1.75] text-blue-grey">
                Good software is rarely a purely technical achievement. It is a decision about what matters, a design that makes that decision obvious, and engineering that holds up when the business changes. That conviction sits at the center of BloomStack.
              </p>
              {SITE_CONFIG.namingRationaleConfirmed && (
                <p className="mt-4 text-[1.03125rem] leading-[1.75] text-blue-grey">
                  The name reflects how we think about technology. A stack is the foundation: the code, infrastructure and architecture that everything else depends on. Bloom is what that foundation should make possible, which is products, teams and businesses that grow.
                </p>
              )}
              {SITE_CONFIG.foundingYear && (
                <p className="mt-4 text-[0.95rem] font-medium text-navy">
                  Founded in {SITE_CONFIG.foundingYear}.
                </p>
              )}
            </div>

            <div className="grid gap-5 lg:col-span-6" data-animate="stagger-grid">
              <div className="rounded-2xl border border-mist-border bg-white p-7 shadow-[var(--shadow-subtle)]">
                <Compass className="mb-3 h-5 w-5 text-teal-accessible" aria-hidden="true" />
                <h2 className="font-display text-[1.35rem] font-bold text-navy">Our vision</h2>
                <p className="mt-3 text-[0.98rem] leading-[1.7] text-blue-grey">
                  To be the technology company businesses turn to when they want to build something that lasts: software that is clear in purpose, considered in design and strong in engineering.
                </p>
              </div>
              <div className="rounded-2xl border border-aqua/25 bg-navy p-7 text-white on-dark" data-surface="dark">
                <ShieldCheck className="mb-3 h-5 w-5 text-aqua" aria-hidden="true" />
                <h2 className="font-display text-[1.35rem] font-bold text-white">Our mission</h2>
                <p className="mt-3 text-[0.98rem] leading-[1.7] text-slate-on-dark">
                  To help businesses turn ideas and operational challenges into practical digital solutions, through modern software engineering, thoughtful design, intelligent automation and scalable technology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <SectionHeader eyebrow="Principles" title="The values behind our work" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-animate="stagger-grid">
            {ABOUT_VALUES.map((value, idx) => (
              <div
                key={value.title}
                className="rounded-2xl border border-mist-border bg-mist/60 p-6 transition-colors hover:border-teal/40"
              >
                <span className="font-mono text-[0.78rem] font-bold text-teal-accessible">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-[1.22rem] font-bold text-navy">
                  {value.title}
                </h3>
                <p className="mt-2.5 text-[0.95rem] leading-[1.68] text-blue-grey">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="on-dark bg-navy py-20 text-white sm:py-24" data-surface="dark">
        <div className="container-site">
          <SectionHeader
            eyebrow="Differentiators"
            title="What makes BloomStack different"
            surface="dark"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2" data-animate="stagger-grid">
            {ABOUT_DIFFERENTIATORS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/12 bg-navy-elevated p-7"
              >
                <h3 className="font-display text-[1.25rem] font-bold text-aqua">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.98rem] leading-[1.7] text-slate-on-dark">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach to technology & Commitments */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6" data-animate="fade-up">
              <p className="text-eyebrow mb-3 text-teal-accessible">Engineering Standards</p>
              <h2 className="heading-section text-navy">Our approach to technology</h2>
              <div className="mt-5 space-y-4 text-[1.03125rem] leading-[1.72] text-blue-grey">
                <p>
                  We choose tools for the problem at hand. That usually means proven, well-supported technologies for the foundations of a product, and newer tools only where they offer a clear advantage.
                </p>
                <p>
                  Security, performance and accessibility are part of how we build from the start, not a final checklist. Code is written to be readable and testable, because software that cannot be understood cannot be safely improved.
                </p>
                <p>
                  When a project involves AI, we begin with a clearly defined task, realistic expectations and a plan for how the results will be reviewed.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/technologies"
                  className="inline-flex items-center gap-1.5 font-semibold text-teal-accessible hover:text-navy"
                >
                  Explore technologies
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/process"
                  className="inline-flex items-center gap-1.5 font-semibold text-teal-accessible hover:text-navy"
                >
                  See our process
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6" data-animate="fade-up">
              <div className="rounded-2xl border border-mist-border bg-white p-7 shadow-[var(--shadow-subtle)] sm:p-8">
                <h2 className="font-display text-[1.5rem] font-bold text-navy">
                  Our commitment to clients
                </h2>
                <ul className="mt-6 space-y-4">
                  {[
                    {
                      title: 'Clear scope.',
                      text: 'We define what is being built, and why, before development begins.',
                    },
                    {
                      title: 'Honest estimates.',
                      text: 'We explain our assumptions and tell you early if something changes.',
                    },
                    {
                      title: 'Regular visibility.',
                      text: 'You will see progress as it happens.',
                    },
                    {
                      title: 'Documentation and handover.',
                      text: 'You should always be able to understand what has been built.',
                    },
                    {
                      title: 'Support after launch.',
                      text: 'We plan for what happens once your product is live.',
                    },
                  ].map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-teal-accessible" aria-hidden="true" />
                      <p className="text-[0.96rem] leading-[1.65] text-blue-grey">
                        <strong className="font-semibold text-navy">{item.title}</strong> {item.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founders — hidden until real founder bios and portraits are provided */}
      {SITE_CONFIG.founders.length > 0 && (
        <section className="bg-white py-20 sm:py-24">
          <div className="container-site">
            <SectionHeader eyebrow="Leadership" title="Meet the founders" />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {SITE_CONFIG.founders.map((founder) => (
                <article key={founder.name} className="rounded-2xl border border-mist-border bg-mist p-6">
                  <h3 className="font-display text-[1.25rem] font-bold text-navy">{founder.name}</h3>
                  <p className="text-[0.875rem] font-medium text-teal-accessible">{founder.role}</p>
                  <p className="mt-3 text-[0.95rem] leading-[1.7] text-blue-grey">{founder.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalCtaBanner
        title="Let's talk about what you want to build"
        description="Whether you are planning a new product or rethinking an existing system, we would be glad to discuss your goals."
        primaryLabel="Talk to Our Team"
        primaryHref="/contact"
        secondaryLabel="Explore Our Capabilities"
        secondaryHref="/services"
      />
    </>
  );
}

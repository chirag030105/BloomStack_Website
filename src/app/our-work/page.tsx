import React from 'react';
import Link from 'next/link';
import { ArrowRight, FolderOpen } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FinalCtaBanner } from '@/components/ui/FinalCtaBanner';
import { SERVICES } from '@/content/services';
import { getPublishedProjects } from '@/content/portfolio';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Our Work: Software Development Portfolio | BloomStack',
  description:
    'See how BloomStack structures and labels its software, web application and digital product work, and explore our six core service capabilities.',
  path: '/our-work',
});

export default function OurWorkPage() {
  const projects = getPublishedProjects();

  return (
    <>
      <section className="on-dark bg-navy py-16 text-white sm:py-24" data-surface="dark">
        <div className="container-site">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Our Work', path: '/our-work' }]} />
          <div className="max-w-3xl">
            <p className="text-eyebrow mb-4 text-aqua">Portfolio</p>
            <h1 className="display-page text-white" data-animate="hero-heading">
              Our work: software, design and digital products
            </h1>
            <p className="mt-6 text-[1.1rem] leading-[1.72] text-slate-on-dark" data-animate="hero-copy">
              This is where BloomStack&apos;s projects are shown, with the challenge each one addressed, the solution we built and the technology behind it. We keep this page honest: every project is clearly labeled, and results are shown only where they can be verified.
            </p>
          </div>
        </div>
      </section>

      {/* Labeling policy */}
      <section className="bg-mist py-16 sm:py-20">
        <div className="container-site">
          <SectionHeader eyebrow="Transparency" title="How we label our work" />
          <div className="mt-8 grid gap-5 md:grid-cols-3" data-animate="stagger-grid">
            {[
              {
                label: 'Client Project',
                text: 'Work delivered for a client, shown with their permission.',
              },
              {
                label: 'Internal Product',
                text: 'A product BloomStack designed and built for itself.',
              },
              {
                label: 'Demonstration Project',
                text: 'A concept or sample built to show our capabilities. It is not client work and does not represent real business results.',
              },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-mist-border bg-white p-6">
                <span className="inline-block rounded-full bg-navy px-3 py-1 text-[0.75rem] font-semibold text-aqua">
                  {item.label}
                </span>
                <p className="mt-3 text-[0.95rem] leading-[1.68] text-blue-grey">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects list OR honest empty state */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-site">
          <SectionHeader eyebrow="Case Studies" title="Featured projects" />

          {projects.length === 0 ? (
            <div
              className="mt-8 rounded-2xl border border-mist-border bg-mist p-8 sm:p-12"
              data-animate="fade-up"
            >
              <div className="max-w-2xl">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-aqua">
                  <FolderOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-[1.45rem] font-bold text-navy">
                  No case studies are published yet.
                </h3>
                <p className="mt-3 text-[1rem] leading-[1.7] text-blue-grey">
                  We publish projects only after they are real, complete and authorized to share. In the meantime, explore our six core services below or talk to us directly about what you want to build.
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-animate="stagger-grid">
              {projects.map((project) => (
                <article
                  key={project.slug}
                  className="flex flex-col rounded-2xl border border-mist-border bg-mist p-6 transition-all hover:border-teal/40 hover:shadow-[var(--shadow-card)]"
                >
                  <span className="inline-block w-fit rounded-full bg-navy px-3 py-1 text-[0.72rem] font-semibold text-aqua">
                    {project.type}
                  </span>
                  <h3 className="mt-4 font-display text-[1.28rem] font-bold text-navy">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[0.95rem] leading-[1.65] text-blue-grey">
                    {project.summary}
                  </p>
                  <Link
                    href={`/our-work/${project.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 font-semibold text-teal-accessible hover:text-navy"
                  >
                    Read the case study
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          )}

          {/* Explore by service links */}
          <div className="mt-16">
            <h2 className="font-display text-[1.5rem] font-bold text-navy">Explore by service</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={service.href}
                  className="group flex items-center justify-between rounded-xl border border-mist-border bg-mist/60 px-5 py-4 font-medium text-navy transition-colors hover:border-teal-accessible hover:bg-white hover:text-teal-accessible"
                >
                  <span>{service.title}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner
        title="Have a project in mind?"
        description="We would be glad to discuss what you want to build and how we could approach it."
        primaryLabel="Discuss Your Project"
        primaryHref="/contact"
        secondaryLabel="Get a Project Estimate"
        secondaryHref="/get-a-quote"
      />
    </>
  );
}

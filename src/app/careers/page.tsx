import React from 'react';
import Link from 'next/link';
import { ArrowRight, Briefcase } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SITE_CONFIG } from '@/content/site-config';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Careers at BloomStack | Join Our Team',
  description:
    'Learn about the craft and collaboration values behind BloomStack. Current job openings will be posted here when roles become available.',
  path: '/careers',
});

export default function CareersPage() {
  const hasRoles = SITE_CONFIG.openRoles.length > 0;

  return (
    <>
      <section className="on-dark bg-navy py-16 text-white sm:py-24" data-surface="dark">
        <div className="container-site">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Careers', path: '/careers' }]} />
          <div className="max-w-3xl">
            <p className="text-eyebrow mb-4 text-aqua">Careers</p>
            <h1 className="display-page text-white" data-animate="hero-heading">
              Build software that matters, with people who care how it is made
            </h1>
            <p className="mt-6 text-[1.1rem] leading-[1.72] text-slate-on-dark" data-animate="hero-copy">
              BloomStack is a software development company. We value people who take pride in clear thinking and careful work, whether they write code, shape interfaces, test products or guide projects.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <div className="container-site">
          <SectionHeader eyebrow="Culture" title="What we value in our work" />
          <div className="mt-10 grid gap-6 md:grid-cols-3" data-animate="stagger-grid">
            {[
              {
                title: 'Meaningful, varied work',
                text: 'Projects span websites, business software, design, automation and digital products, building both breadth and depth.',
              },
              {
                title: 'Craft and collaboration',
                text: 'Designers, engineers and project leads work together from the beginning of a project, not in separate stages.',
              },
              {
                title: 'Room to grow',
                text: 'We encourage curiosity, ask clear questions and care about finishing what we start.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-mist-border bg-white p-6">
                <h3 className="font-display text-[1.22rem] font-bold text-navy">{item.title}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-[1.68] text-blue-grey">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="container-site">
          <SectionHeader eyebrow="Opportunities" title="Open positions" />
          {!hasRoles ? (
            <div className="mt-8 rounded-2xl border border-mist-border bg-mist p-8 sm:p-12" data-animate="fade-up">
              <div className="max-w-2xl">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-aqua">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-[1.45rem] font-bold text-navy">
                  There are no open positions right now.
                </h3>
                <p className="mt-3 text-[1rem] leading-[1.7] text-blue-grey">
                  When genuine roles become available, they will be listed here with clear role expectations and application instructions.
                </p>
                <div className="mt-6">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 font-semibold text-teal-accessible hover:text-navy"
                  >
                    Learn About BloomStack
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-8 space-y-4">
              {SITE_CONFIG.openRoles.map((role) => (
                <article key={role.id} className="rounded-2xl border border-mist-border bg-mist p-6">
                  <h3 className="font-display text-[1.25rem] font-bold text-navy">{role.title}</h3>
                  <p className="mt-1 text-[0.875rem] font-medium text-teal-accessible">
                    {role.team} · {role.location} · {role.employmentType}
                  </p>
                  <p className="mt-3 text-[0.95rem] text-blue-grey">{role.description}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

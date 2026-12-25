import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { FinalCtaBanner } from '@/components/ui/FinalCtaBanner';
import { getProjectBySlug, getPublishedProjects } from '@/content/portfolio';
import { getServiceBySlug } from '@/content/services';
import { buildMetadata } from '@/lib/seo';

export const dynamicParams = true;

export function generateStaticParams() {
  return getPublishedProjects().map((p) => ({ 'project-slug': p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ 'project-slug': string }>;
}): Promise<Metadata> {
  const resolved = await params;
  const project = getProjectBySlug(resolved['project-slug']);
  if (!project) {
    return buildMetadata({
      title: 'Project Not Found | BloomStack',
      description: 'This project case study could not be found.',
      path: '/our-work',
      noindex: true,
    });
  }
  return buildMetadata({
    title: `${project.title} | Our Work | BloomStack`,
    description: project.summary,
    path: `/our-work/${project.slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ 'project-slug': string }>;
}) {
  const resolved = await params;
  const project = getProjectBySlug(resolved['project-slug']);
  if (!project) {
    notFound();
  }

  return (
    <>
      <section className="on-dark bg-navy py-16 text-white sm:py-24" data-surface="dark">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Our Work', path: '/our-work' },
              { name: project.title, path: `/our-work/${project.slug}` },
            ]}
          />
          <span className="inline-block rounded-full bg-aqua/15 border border-aqua/30 px-3 py-1 text-[0.75rem] font-semibold text-aqua">
            {project.type}
          </span>
          <h1 className="display-page mt-4 text-white">{project.title}</h1>
          <p className="mt-5 max-w-2xl text-[1.1rem] text-slate-on-dark">{project.summary}</p>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-24">
        <div className="container-narrow space-y-12">
          <div>
            <h2 className="heading-section text-navy">Overview</h2>
            <p className="mt-4 text-[1.03rem] leading-[1.75] text-blue-grey">{project.overview}</p>
          </div>
          <div>
            <h2 className="heading-section text-navy">The challenge</h2>
            <p className="mt-4 text-[1.03rem] leading-[1.75] text-blue-grey">{project.challenge}</p>
          </div>
          <div>
            <h2 className="heading-section text-navy">The solution</h2>
            <p className="mt-4 text-[1.03rem] leading-[1.75] text-blue-grey">{project.solution}</p>
          </div>
          {project.technologies.length > 0 && (
            <div>
              <h2 className="heading-section text-navy">Technology</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li key={tech} className="rounded-lg border border-mist-border bg-white px-3.5 py-2 text-[0.9rem] font-medium text-navy">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {project.outcomes && project.outcomes.length > 0 && (
            <div>
              <h2 className="heading-section text-navy">Outcomes</h2>
              <ul className="mt-4 space-y-2 text-[1rem] text-blue-grey list-disc pl-5">
                {project.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h2 className="font-display text-[1.5rem] font-bold text-navy">Related services</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {project.services.map((slug) => {
                const svc = getServiceBySlug(slug);
                if (!svc) return null;
                return (
                  <Link
                    key={slug}
                    href={svc.href}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-mist-border bg-white px-4 py-2.5 text-[0.9rem] font-semibold text-teal-accessible hover:border-teal-accessible"
                  >
                    {svc.title}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner
        title="Have a similar project in mind?"
        description="Tell us what you want to achieve and we will recommend a practical approach."
      />
    </>
  );
}

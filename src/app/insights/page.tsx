import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FinalCtaBanner } from '@/components/ui/FinalCtaBanner';
import { INSIGHT_TOPICS } from '@/content/pages';
import { getPublishedArticles } from '@/content/insights';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Insights on Software, Design & AI | BloomStack',
  description:
    'Practical articles on web development, software engineering, UI/UX design, AI, automation, CRM and ERP, and building digital products.',
  path: '/insights',
});

export default function InsightsPage() {
  const articles = getPublishedArticles();

  return (
    <>
      <section className="on-dark bg-navy py-16 text-white sm:py-24" data-surface="dark">
        <div className="container-site">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Insights', path: '/insights' }]} />
          <div className="max-w-3xl">
            <p className="text-eyebrow mb-4 text-aqua">Insights</p>
            <h1 className="display-page text-white" data-animate="hero-heading">
              Insights on software, design and digital products
            </h1>
            <p className="mt-6 text-[1.1rem] leading-[1.72] text-slate-on-dark" data-animate="hero-copy">
              Practical writing from the BloomStack team on building better software: the decisions, trade-offs and ideas that matter when you plan, design and launch digital products.
            </p>
          </div>
        </div>
      </section>

      {/* Topics — plain text descriptions when no articles are published yet */}
      <section className="bg-mist py-16 sm:py-20">
        <div className="container-site">
          <SectionHeader eyebrow="Topics" title="Browse by topic" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-animate="stagger-grid">
            {INSIGHT_TOPICS.map((topic) => {
              const hasArticles = articles.some((a) => a.categorySlug === topic.slug);
              return hasArticles ? (
                <Link
                  key={topic.slug}
                  href={`/insights/category/${topic.slug}`}
                  className="group rounded-2xl border border-mist-border bg-white p-6 transition-colors hover:border-teal-accessible"
                >
                  <h3 className="font-display text-[1.2rem] font-bold text-navy group-hover:text-teal-accessible">
                    {topic.name}
                  </h3>
                  <p className="mt-2 text-[0.94rem] leading-[1.65] text-blue-grey">
                    {topic.description}
                  </p>
                </Link>
              ) : (
                <div key={topic.slug} className="rounded-2xl border border-mist-border bg-white p-6">
                  <h3 className="font-display text-[1.2rem] font-bold text-navy">{topic.name}</h3>
                  <p className="mt-2 text-[0.94rem] leading-[1.65] text-blue-grey">
                    {topic.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Articles OR honest empty state */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-site">
          <SectionHeader eyebrow="Publications" title="Latest articles" />
          {articles.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-mist-border bg-mist p-8 sm:p-12" data-animate="fade-up">
              <div className="max-w-2xl">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-aqua">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-[1.45rem] font-bold text-navy">
                  No articles are published yet.
                </h3>
                <p className="mt-3 text-[1rem] leading-[1.7] text-blue-grey">
                  We prefer practical, thoroughly reviewed guides over filler posts. Real articles will appear here as soon as they are ready for publication.
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-animate="stagger-grid">
              {articles.map((article) => (
                <article
                  key={article.slug}
                  className="flex flex-col rounded-2xl border border-mist-border bg-mist p-6"
                >
                  <span className="text-[0.78rem] font-semibold uppercase tracking-[0.05em] text-teal-accessible">
                    {article.categoryName}
                  </span>
                  <h3 className="mt-2 font-display text-[1.25rem] font-bold text-navy">
                    {article.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[0.94rem] leading-[1.65] text-blue-grey">
                    {article.excerpt}
                  </p>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 font-semibold text-teal-accessible hover:text-navy"
                  >
                    Read article
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          )}

          <div className="mt-14 max-w-3xl">
            <h2 className="font-display text-[1.5rem] font-bold text-navy">How we write</h2>
            <p className="mt-3 text-[1.03rem] leading-[1.75] text-blue-grey">
              Each article is written to answer a real question a business owner, product manager or technical lead might ask. We explain the trade-offs honestly, avoid hype and link to further reading where it helps.
            </p>
          </div>
        </div>
      </section>

      <FinalCtaBanner
        title="Planning a project?"
        description="If a question about software architecture, UX or automation is on your mind, we are happy to talk it through."
        primaryLabel="Talk to Our Team"
        primaryHref="/contact"
        secondaryLabel="Get a Project Estimate"
        secondaryHref="/get-a-quote"
      />
    </>
  );
}

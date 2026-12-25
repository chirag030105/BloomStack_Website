import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { getArticlesByCategory, getPublishedArticles } from '@/content/insights';
import { INSIGHT_TOPICS } from '@/content/pages';
import { buildMetadata } from '@/lib/seo';

export const dynamicParams = true;

export function generateStaticParams() {
  const activeSlugs = Array.from(new Set(getPublishedArticles().map((a) => a.categorySlug)));
  return activeSlugs.map((slug) => ({ 'category-slug': slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ 'category-slug': string }>;
}): Promise<Metadata> {
  const resolved = await params;
  const slug = resolved['category-slug'];
  const articles = getArticlesByCategory(slug);
  const topic = INSIGHT_TOPICS.find((t) => t.slug === slug);

  if (!topic || articles.length === 0) {
    return buildMetadata({
      title: 'Category Not Found | BloomStack',
      description: 'No published articles were found for this category.',
      path: '/insights',
      noindex: true,
    });
  }

  return buildMetadata({
    title: `${topic.name} Articles | Insights | BloomStack`,
    description: topic.description,
    path: `/insights/category/${topic.slug}`,
  });
}

export default async function InsightCategoryPage({
  params,
}: {
  params: Promise<{ 'category-slug': string }>;
}) {
  const resolved = await params;
  const slug = resolved['category-slug'];
  const articles = getArticlesByCategory(slug);
  const topic = INSIGHT_TOPICS.find((t) => t.slug === slug);

  // Do not render empty category pages
  if (!topic || articles.length === 0) {
    notFound();
  }

  return (
    <>
      <section className="on-dark bg-navy py-16 text-white sm:py-24" data-surface="dark">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Insights', path: '/insights' },
              { name: topic.name, path: `/insights/category/${topic.slug}` },
            ]}
          />
          <h1 className="display-page text-white">{topic.name}</h1>
          <p className="mt-4 max-w-2xl text-[1.08rem] text-slate-on-dark">{topic.description}</p>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-24">
        <div className="container-site grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article key={article.slug} className="rounded-2xl border border-mist-border bg-white p-6">
              <h2 className="font-display text-[1.25rem] font-bold text-navy">{article.title}</h2>
              <p className="mt-2 text-[0.94rem] text-blue-grey">{article.excerpt}</p>
              <Link
                href={`/insights/${article.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 font-semibold text-teal-accessible hover:text-navy"
              >
                Read article
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

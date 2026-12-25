import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { FinalCtaBanner } from '@/components/ui/FinalCtaBanner';
import { JsonLd } from '@/components/ui/JsonLd';
import { getArticleBySlug, getPublishedArticles } from '@/content/insights';
import { getServiceBySlug } from '@/content/services';
import { SITE_CONFIG } from '@/content/site-config';
import { buildCanonicalUrl, buildMetadata } from '@/lib/seo';

export const dynamicParams = true;

export function generateStaticParams() {
  return getPublishedArticles().map((a) => ({ 'article-slug': a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ 'article-slug': string }>;
}): Promise<Metadata> {
  const resolved = await params;
  const article = getArticleBySlug(resolved['article-slug']);
  if (!article) {
    return buildMetadata({
      title: 'Article Not Found | BloomStack',
      description: 'This article could not be found.',
      path: '/insights',
      noindex: true,
    });
  }
  return buildMetadata({
    title: `${article.title} | Insights | BloomStack`,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    ogType: 'article',
  });
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ 'article-slug': string }>;
}) {
  const resolved = await params;
  const article = getArticleBySlug(resolved['article-slug']);
  if (!article) {
    notFound();
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: { '@type': 'Organization', name: article.authorName },
    publisher: { '@type': 'Organization', name: SITE_CONFIG.brandName },
    mainEntityOfPage: buildCanonicalUrl(`/insights/${article.slug}`),
  };

  return (
    <>
      <JsonLd data={schema} />
      <section className="on-dark bg-navy py-16 text-white sm:py-24" data-surface="dark">
        <div className="container-narrow">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Insights', path: '/insights' },
              { name: article.title, path: `/insights/${article.slug}` },
            ]}
          />
          <p className="text-eyebrow mb-3 text-aqua">{article.categoryName}</p>
          <h1 className="display-page text-white">{article.title}</h1>
          <p className="mt-4 text-[0.92rem] text-slate-on-dark">
            {article.publishedAt} · {article.readingTimeMinutes} min read
          </p>
        </div>
      </section>

      <article className="bg-mist py-16 sm:py-20">
        <div className="container-narrow space-y-6 editorial-prose">
          {article.bodyParagraphs.map((block, i) => (
            <div key={i}>
              {block.heading && (
                <h2 className="mt-8 font-display text-[1.5rem] font-bold text-navy">
                  {block.heading}
                </h2>
              )}
              <p className="mt-3">{block.text}</p>
            </div>
          ))}

          {article.relatedServices.length > 0 && (
            <div className="mt-12 border-t border-mist-border pt-8">
              <h2 className="font-display text-[1.25rem] font-bold text-navy">Related services</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {article.relatedServices.map((slug) => {
                  const svc = getServiceBySlug(slug);
                  if (!svc) return null;
                  return (
                    <Link
                      key={slug}
                      href={svc.href}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-mist-border bg-white px-4 py-2 text-[0.9rem] font-semibold text-teal-accessible hover:border-teal-accessible"
                    >
                      {svc.title}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </article>

      <FinalCtaBanner
        title="Want to discuss this topic for your business?"
        description="Talk to our team about how these ideas apply to your product or operations."
        primaryLabel="Talk to Our Team"
        primaryHref="/contact"
      />
    </>
  );
}

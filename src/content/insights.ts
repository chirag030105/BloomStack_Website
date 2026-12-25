import type { ServiceSlug } from './services';

export interface InsightArticle {
  slug: string;
  title: string;
  categorySlug: string;
  categoryName: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  readingTimeMinutes: number;
  authorName: string;
  relatedServices: ServiceSlug[];
  bodyParagraphs: { heading?: string; text: string }[];
  published: boolean;
}

/**
 * Intentionally empty until real articles are written and approved.
 * The 12-article editorial plan in bloomstack-website-content.md is a plan,
 * NOT published content.
 */
export const ARTICLES: InsightArticle[] = [];

export function getPublishedArticles(): InsightArticle[] {
  return ARTICLES.filter((a) => a.published);
}

export function getArticleBySlug(slug: string): InsightArticle | undefined {
  return getPublishedArticles().find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): InsightArticle[] {
  return getPublishedArticles().filter((a) => a.categorySlug === categorySlug);
}

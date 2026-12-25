import type { MetadataRoute } from 'next';
import { SERVICES } from '@/content/services';
import { getPublishedProjects } from '@/content/portfolio';
import { getPublishedArticles } from '@/content/insights';
import { SITE_CONFIG } from '@/content/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.getSiteUrl();

  const staticRoutes: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }[] = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/services', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/our-work', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/industries', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/technologies', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/process', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/insights', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/careers', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/get-a-quote', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/faq', priority: 0.7, changeFrequency: 'monthly' },
  ];

  // Include legal pages only once approved for publication
  if (SITE_CONFIG.legalApproved.privacyPolicy) {
    staticRoutes.push({ path: '/privacy-policy', priority: 0.3, changeFrequency: 'monthly' });
  }
  if (SITE_CONFIG.legalApproved.termsOfService) {
    staticRoutes.push({ path: '/terms-of-service', priority: 0.3, changeFrequency: 'monthly' });
  }
  if (SITE_CONFIG.legalApproved.cookiePolicy) {
    staticRoutes.push({ path: '/cookie-policy', priority: 0.3, changeFrequency: 'monthly' });
  }
  if (SITE_CONFIG.legalApproved.accessibility) {
    staticRoutes.push({ path: '/accessibility', priority: 0.3, changeFrequency: 'monthly' });
  }

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${baseUrl}${service.href}`,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  const projectRoutes = getPublishedProjects().map((project) => ({
    url: `${baseUrl}/our-work/${project.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const articleRoutes = getPublishedArticles().map((article) => ({
    url: `${baseUrl}/insights/${article.slug}`,
    lastModified: article.updatedAt || article.publishedAt,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // Non-empty insight categories only
  const activeCategories = Array.from(
    new Set(getPublishedArticles().map((a) => a.categorySlug))
  ).map((slug) => ({
    url: `${baseUrl}/insights/category/${slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.5,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route.path === '/' ? '/' : route.path}`,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...serviceRoutes,
    ...projectRoutes,
    ...articleRoutes,
    ...activeCategories,
  ];
}

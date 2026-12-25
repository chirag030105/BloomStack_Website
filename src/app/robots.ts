import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/content/site-config';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = SITE_CONFIG.getSiteUrl();

  if (!SITE_CONFIG.isIndexingAllowed()) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/thank-you'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

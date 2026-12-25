import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/content/site-config';

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  ogType?: 'website' | 'article';
}

export function buildCanonicalUrl(path: string): string {
  const base = SITE_CONFIG.getSiteUrl();
  const normalized = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`;
  return `${base}${normalized}`;
}

export function buildMetadata({
  title,
  description,
  path,
  noindex = false,
  ogType = 'website',
}: PageMetadataOptions): Metadata {
  const canonical = buildCanonicalUrl(path);
  const allowIndex = SITE_CONFIG.isIndexingAllowed() && !noindex;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    robots: allowIndex
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
          },
        }
      : {
          index: false,
          follow: false,
        },
    openGraph: {
      type: ogType,
      locale: 'en_US',
      url: canonical,
      siteName: SITE_CONFIG.brandName,
      title,
      description,
      images: [
        {
          url: buildCanonicalUrl('/opengraph-image'),
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [buildCanonicalUrl('/opengraph-image')],
    },
  };
}

/**
 * Safely serialize JSON-LD by escaping `<` to prevent script-tag breakout.
 */
export function safeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildOrganizationSchema(): Record<string, unknown> {
  const siteUrl = SITE_CONFIG.getSiteUrl();
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.brandName,
    url: siteUrl,
    logo: `${siteUrl}/branding/bloomstack-final-logo.png`,
    slogan: SITE_CONFIG.tagline,
    description: SITE_CONFIG.defaultSocialDescription,
  };

  if (SITE_CONFIG.socialProfiles.length > 0) {
    schema.sameAs = SITE_CONFIG.socialProfiles.map((p) => p.url);
  }
  if (SITE_CONFIG.contactEmail) {
    schema.email = SITE_CONFIG.contactEmail;
  }
  return schema;
}

export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.getSiteUrl(),
    description: SITE_CONFIG.defaultSocialDescription,
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function buildServiceSchema(params: {
  name: string;
  description: string;
  path: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: params.name,
    description: params.description,
    url: buildCanonicalUrl(params.path),
    provider: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.getSiteUrl(),
    },
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

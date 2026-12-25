/**
 * Central typed configuration for BloomStack.
 * Every unresolved founder/legal fact lives here as `null`, `false`, or `[]`
 * so nothing unverified is ever rendered publicly or invented.
 * See UNRESOLVED.md for the matching private founder checklist.
 */

export interface SocialProfile {
  label: string;
  url: string;
}

export interface FounderProfile {
  name: string;
  role: string;
  bio: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface Testimonial {
  quote: string;
  authorName: string;
  authorRole: string;
  company: string;
}

export interface OpenRole {
  id: string;
  title: string;
  team: string;
  location: string;
  employmentType: string;
  description: string;
}

export const SITE_CONFIG = {
  brandName: 'BloomStack',
  tagline: 'Software built to grow.',
  defaultSocialTitle: 'BloomStack | Custom Software & Web Development Company',
  defaultSocialDescription:
    'Websites, web applications, custom software, CRM and ERP systems and AI automation, designed and engineered to grow with your business.',
  footerDescription:
    'BloomStack designs and builds websites, web applications, custom software, CRM and ERP platforms and AI automation for businesses that want technology built to last.',

  /**
   * Public site URL resolved from environment. Never guess a custom domain.
   * Falls back to localhost during local development only.
   */
  getSiteUrl(): string {
    const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    if (raw && /^https?:\/\//i.test(raw)) {
      return raw.replace(/\/+$/, '');
    }
    return 'http://localhost:3000';
  },

  /**
   * Returns false on preview/staging deployments if NEXT_PUBLIC_ALLOW_INDEXING === 'false'.
   */
  isIndexingAllowed(): boolean {
    if (process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'false') {
      return false;
    }
    if (process.env.CONTEXT === 'deploy-preview' || process.env.CONTEXT === 'branch-deploy') {
      return false;
    }
    return true;
  },

  // --- UNRESOLVED ITEMS (set real verified values only after founder confirmation) ---
  legalCompanyName: null as string | null,
  registeredAddress: null as string | null,
  governingJurisdiction: null as string | null,
  disputeVenue: null as string | null,
  childrenMinimumAge: null as number | null,

  contactEmail: null as string | null,
  privacyEmail: null as string | null,
  careersApplicationEmail: null as string | null,
  phone: null as string | null,
  location: null as string | null,
  businessHours: null as string | null,

  foundingYear: null as number | null,
  namingRationaleConfirmed: false,
  targetMarketsStatement: null as string | null,
  engagementModelsConfirmed: false,
  responseTimeCommitment: null as string | null,
  communicationCadenceConfirmed: false,
  ownershipTermsConfirmed: false,
  supportTermsConfirmed: false,
  ndaPracticeConfirmed: false,
  mobileBuildCapabilityConfirmed: false,
  marketingScopeConfirmed: false,
  formEstimatedMinutes: null as number | null,
  budgetRanges: null as readonly string[] | null,
  technologiesConfirmed: false,
  processConfirmed: false,
  cultureConfirmed: false,
  hostingMaintainedConfirmed: false,
  thirdPartyNoSaleConfirmed: false,
  accessibilityTargetLevel: null as string | null,

  /**
   * Legal review status. Unapproved draft pages remain viewable for review
   * only after unresolved sentences are stripped, and are excluded from sitemap.xml.
   */
  legalApproved: {
    privacyPolicy: false,
    termsOfService: false,
    cookiePolicy: false,
    accessibility: false,
  },

  legalLastUpdated: {
    privacyPolicy: null as string | null,
    termsOfService: null as string | null,
    cookiePolicy: null as string | null,
  },

  socialProfiles: [] as SocialProfile[],
  founders: [] as FounderProfile[],
  testimonials: [] as Testimonial[],
  openRoles: [] as OpenRole[],
} as const;

export function getCopyrightLine(): string {
  const year = new Date().getFullYear();
  const entity = SITE_CONFIG.legalCompanyName ?? SITE_CONFIG.brandName;
  return `© ${year} ${entity}. All rights reserved.`;
}

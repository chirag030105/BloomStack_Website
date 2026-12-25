import React from 'react';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SITE_CONFIG } from '@/content/site-config';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Terms of Service | BloomStack',
  description:
    'The terms that apply when you use the BloomStack website, request information or submit a project enquiry.',
  path: '/terms-of-service',
  noindex: !SITE_CONFIG.legalApproved.termsOfService,
});

export default function TermsOfServicePage() {
  const entityName = SITE_CONFIG.legalCompanyName ?? SITE_CONFIG.brandName;

  return (
    <>
      <section className="on-dark bg-navy py-14 text-white sm:py-20" data-surface="dark">
        <div className="container-narrow">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Terms of Service', path: '/terms-of-service' }]} />
          <h1 className="display-page text-white" data-animate="hero-heading">Terms of Service</h1>
          {SITE_CONFIG.legalLastUpdated.termsOfService && (
            <p className="mt-3 text-[0.9rem] text-slate-on-dark">
              Last updated: {SITE_CONFIG.legalLastUpdated.termsOfService}
            </p>
          )}
        </div>
      </section>

      <section className="bg-mist py-14 sm:py-20">
        <div className="container-narrow rounded-2xl border border-mist-border bg-white p-7 sm:p-10 editorial-prose space-y-8">
          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">1. Acceptance of these terms</h2>
            <p className="mt-2.5">
              By accessing or using this website, you agree to these terms. If you do not agree, please do not use the website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">2. About the website</h2>
            <p className="mt-2.5">
              This website provides general information about the services of {entityName} (&ldquo;BloomStack&rdquo;). The information is provided for informational purposes only and is not an offer capable of acceptance.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">3. Enquiries, estimates and proposals</h2>
            <p className="mt-2.5">
              Submitting an enquiry does not create a contract. Any estimate or proposal we provide is indicative until a written agreement is signed by both parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">4. Acceptable use</h2>
            <p className="mt-2.5">
              You agree not to misuse the website, including by attempting unauthorized access, introducing malicious code, scraping at a scale that disrupts service or using the website for unlawful purposes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">5. Intellectual property</h2>
            <p className="mt-2.5">
              The website, its content, design and branding belong to BloomStack or its licensors and are protected by applicable laws. You may not copy, modify or distribute them without written permission, except as allowed by law.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">6. Third-party links</h2>
            <p className="mt-2.5">
              The website may link to third-party websites. We do not control and are not responsible for their content or practices.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">7. Disclaimers</h2>
            <p className="mt-2.5">
              The website is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. We make reasonable efforts to keep information accurate, but we do not guarantee that it is complete or error-free.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">8. Limitation of liability</h2>
            <p className="mt-2.5">
              To the extent permitted by applicable law, BloomStack is not liable for indirect or consequential loss arising from use of the website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">9. Privacy and cookies</h2>
            <p className="mt-2.5">
              Our{' '}
              <Link href="/privacy-policy" className="font-medium text-teal-accessible underline">
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link href="/cookie-policy" className="font-medium text-teal-accessible underline">
                Cookie Policy
              </Link>{' '}
              explain how we handle personal information and browser storage.
            </p>
          </section>

          {SITE_CONFIG.governingJurisdiction && (
            <section>
              <h2 className="font-display text-[1.4rem] font-bold text-navy">10. Governing law</h2>
              <p className="mt-2.5">
                These terms are governed by the laws of {SITE_CONFIG.governingJurisdiction}
                {SITE_CONFIG.disputeVenue ? `, and disputes are subject to the courts of ${SITE_CONFIG.disputeVenue}.` : '.'}
              </p>
            </section>
          )}

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">Changes to these terms</h2>
            <p className="mt-2.5">
              We may update these terms from time to time. Continued use of the website after an update means you accept the revised terms.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}

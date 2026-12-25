import React from 'react';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SITE_CONFIG } from '@/content/site-config';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Cookie Policy | BloomStack',
  description:
    'How BloomStack uses cookies and similar browser storage technologies on its website, and how you can manage your preferences.',
  path: '/cookie-policy',
  noindex: !SITE_CONFIG.legalApproved.cookiePolicy,
});

export default function CookiePolicyPage() {
  return (
    <>
      <section className="on-dark bg-navy py-14 text-white sm:py-20" data-surface="dark">
        <div className="container-narrow">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Cookie Policy', path: '/cookie-policy' }]} />
          <h1 className="display-page text-white" data-animate="hero-heading">Cookie Policy</h1>
          {SITE_CONFIG.legalLastUpdated.cookiePolicy && (
            <p className="mt-3 text-[0.9rem] text-slate-on-dark">
              Last updated: {SITE_CONFIG.legalLastUpdated.cookiePolicy}
            </p>
          )}
        </div>
      </section>

      <section className="bg-mist py-14 sm:py-20">
        <div className="container-narrow rounded-2xl border border-mist-border bg-white p-7 sm:p-10 editorial-prose space-y-8">
          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">What are cookies and browser storage?</h2>
            <p className="mt-2.5">
              Cookies are small text files stored on your device when you visit a website. Browser session storage holds brief state strictly for the active tab and clears automatically when the tab closes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">What this website currently uses</h2>
            <p className="mt-2.5">
              BloomStack does <strong>not</strong> currently install advertising, marketing or third-party analytics cookies on this website.
            </p>
            <ul className="mt-4 space-y-3 list-disc pl-5 text-blue-grey">
              <li>
                <strong className="text-navy">Session-only technical flags:</strong> We use temporary <code>sessionStorage</code> keys to avoid repeating the introductory preloader on internal page navigation (<code>bs_intro_seen</code>) and to confirm a just-submitted enquiry before showing the confirmation page (<code>bs_enquiry_confirmed</code>). No personal information or form text is stored in browser storage.
              </li>
              <li>
                <strong className="text-navy">Hosting security:</strong> Our hosting infrastructure may set essential technical headers or transient cookies strictly required to serve and protect the site.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">Managing cookies</h2>
            <p className="mt-2.5">
              You can control or clear cookies and browser storage at any time through your browser settings. Blocking browser session storage may repeat the brief intro animation or display a neutral redirect after form submission.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">Changes to this policy</h2>
            <p className="mt-2.5">
              If analytics or non-essential cookies are introduced in the future, this policy will be updated accordingly before activation. See also our{' '}
              <Link href="/privacy-policy" className="font-medium text-teal-accessible underline">
                Privacy Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </section>
    </>
  );
}

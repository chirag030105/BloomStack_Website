import React from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SITE_CONFIG } from '@/content/site-config';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Privacy Policy | BloomStack',
  description:
    'How BloomStack collects, uses and protects personal information when you use our website, submit an enquiry or contact our team.',
  path: '/privacy-policy',
  noindex: !SITE_CONFIG.legalApproved.privacyPolicy,
});

export default function PrivacyPolicyPage() {
  const siteUrl = SITE_CONFIG.getSiteUrl();
  const entityName = SITE_CONFIG.legalCompanyName ?? SITE_CONFIG.brandName;
  const privacyEmail = SITE_CONFIG.privacyEmail ?? SITE_CONFIG.contactEmail;

  return (
    <>
      <section className="on-dark bg-navy py-14 text-white sm:py-20" data-surface="dark">
        <div className="container-narrow">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy-policy' }]} />
          <h1 className="display-page text-white" data-animate="hero-heading">Privacy Policy</h1>
          {SITE_CONFIG.legalLastUpdated.privacyPolicy && (
            <p className="mt-3 text-[0.9rem] text-slate-on-dark">
              Last updated: {SITE_CONFIG.legalLastUpdated.privacyPolicy}
            </p>
          )}
        </div>
      </section>

      <section className="bg-mist py-14 sm:py-20">
        <div className="container-narrow rounded-2xl border border-mist-border bg-white p-7 sm:p-10 editorial-prose space-y-8">
          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">1. Who we are</h2>
            <p className="mt-2.5">
              {entityName} (&ldquo;BloomStack&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) operates this website at {siteUrl}.
              {SITE_CONFIG.registeredAddress ? ` Our registered address is ${SITE_CONFIG.registeredAddress}.` : ''}
              {privacyEmail ? ` You can contact us about privacy at ${privacyEmail}.` : ''}
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">2. Information we collect</h2>
            <p className="mt-2.5">
              <strong>Information you provide.</strong> When you complete our contact or project enquiry forms, we collect the details you share, such as your name, email address, company, role, selected services, project description and any links or notes you provide.
            </p>
            <p>
              <strong>Technical information.</strong> When you visit this website, our hosting provider processes standard technical request data (such as IP address, browser type, requested page and timestamps) to deliver the website and maintain security. No marketing or advertising analytics trackers are installed by default.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">3. How we use information</h2>
            <p className="mt-2.5">
              We use the personal information you submit to respond to enquiries, prepare project estimates, operate and protect our website, communicate with you regarding your request and meet applicable legal obligations.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">4. Form delivery and third-party processors</h2>
            <p className="mt-2.5">
              This website does not store your form submissions in an application database, spreadsheet or browser storage. When you submit an enquiry, the request is processed by our hosting platform&apos;s server-side function and forwarded to our configured email delivery service (such as Google Apps Script and Gmail) so our team can read and reply to your message.
            </p>
            <p>
              Hosting and email service providers process technical metadata and retain operational logs and delivered emails according to their own policies and terms. We share personal information only where needed to operate this website and handle your enquiry, or where required by law.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">5. How long we keep information</h2>
            <p className="mt-2.5">
              Delivered enquiries are retained in the BloomStack email inbox for as long as needed to respond, follow up and satisfy applicable legal or operational obligations.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">6. Your rights</h2>
            <p className="mt-2.5">
              Depending on where you live, you may have rights to access, correct, delete or restrict the use of your personal information, to object to certain processing, to receive a copy of your data and to withdraw consent.
              {privacyEmail ? ` To exercise any right, contact us at ${privacyEmail}.` : ''}
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">7. Security</h2>
            <p className="mt-2.5">
              We take reasonable technical and organizational measures to protect personal information, including HTTPS in production, server-side validation and input escaping. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">8. Third-party links</h2>
            <p className="mt-2.5">
              Our website may link to other websites. We are not responsible for their privacy practices.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.4rem] font-bold text-navy">9. Changes to this policy</h2>
            <p className="mt-2.5">
              We may update this policy from time to time to reflect changes in our website, service providers or legal obligations.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}

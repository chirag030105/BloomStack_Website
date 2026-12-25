import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Accordion } from '@/components/ui/Accordion';
import { ContactForm } from '@/components/forms/ContactForm';
import { JsonLd } from '@/components/ui/JsonLd';
import { SITE_CONFIG } from '@/content/site-config';
import { buildFaqSchema, buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Contact BloomStack | Discuss Your Project',
  description:
    'Contact BloomStack to discuss a website, software, CRM, AI or product idea. Tell us what you want to build and we will guide you on next steps.',
  path: '/contact',
});

const CONTACT_FAQS = [
  {
    question: 'Do I need a finished brief before contacting you?',
    answer:
      'No. Many projects begin with a rough idea. We can help you shape it into a clear scope.',
  },
  {
    question: 'Is what I share kept confidential?',
    answer:
      'We treat the information you send as private and use it only to respond to your enquiry. If your project involves sensitive details, mention this in your message so that confidentiality arrangements can be discussed before you share more.',
  },
  {
    question: 'I am looking for a job, not a project. Where should I go?',
    answer:
      'Please visit our Careers page to view current opportunities.',
  },
];

export default function ContactPage() {
  const hasPublicContactInfo = Boolean(
    SITE_CONFIG.contactEmail ||
      SITE_CONFIG.phone ||
      SITE_CONFIG.location ||
      SITE_CONFIG.businessHours ||
      SITE_CONFIG.socialProfiles.length > 0
  );

  return (
    <>
      <JsonLd data={buildFaqSchema(CONTACT_FAQS)} />

      <section className="on-dark bg-navy py-16 text-white sm:py-24" data-surface="dark">
        <div className="container-site">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]} />
          <div className="max-w-3xl">
            <p className="text-eyebrow mb-4 text-aqua">Contact</p>
            <h1 className="display-page text-white" data-animate="hero-heading">
              Let&apos;s talk about what you want to build
            </h1>
            <p className="mt-6 text-[1.1rem] leading-[1.72] text-slate-on-dark" data-animate="hero-copy">
              Whether you have a detailed brief or only the beginning of an idea, we would like to hear about it. Tell us where you are, and we will help you find a sensible next step.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-24">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Form column */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-mist-border bg-white p-6 shadow-[var(--shadow-subtle)] sm:p-9">
                <h2 className="font-display text-[1.6rem] font-bold text-navy">
                  Send us a message
                </h2>
                <p className="mt-2 mb-7 text-[0.96rem] text-blue-grey">
                  Share a short overview of your project or question below.
                </p>
                <ContactForm />
              </div>
            </div>

            {/* Info sidebar */}
            <div className="space-y-6 lg:col-span-5">
              {hasPublicContactInfo && (
                <div className="rounded-2xl border border-mist-border bg-white p-6 sm:p-7">
                  <h2 className="font-display text-[1.3rem] font-bold text-navy">Ways to reach us</h2>
                  <dl className="mt-4 space-y-3 text-[0.95rem]">
                    {SITE_CONFIG.contactEmail && (
                      <div>
                        <dt className="font-semibold text-navy">Email</dt>
                        <dd>
                          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-teal-accessible hover:underline">
                            {SITE_CONFIG.contactEmail}
                          </a>
                        </dd>
                      </div>
                    )}
                    {SITE_CONFIG.phone && (
                      <div>
                        <dt className="font-semibold text-navy">Phone</dt>
                        <dd className="text-blue-grey">{SITE_CONFIG.phone}</dd>
                      </div>
                    )}
                    {SITE_CONFIG.location && (
                      <div>
                        <dt className="font-semibold text-navy">Location</dt>
                        <dd className="text-blue-grey">{SITE_CONFIG.location}</dd>
                      </div>
                    )}
                    {SITE_CONFIG.businessHours && (
                      <div>
                        <dt className="font-semibold text-navy">Hours</dt>
                        <dd className="text-blue-grey">{SITE_CONFIG.businessHours}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              )}

              <div className="rounded-2xl border border-mist-border bg-white p-6 sm:p-7">
                <h2 className="font-display text-[1.3rem] font-bold text-navy">What happens next</h2>
                <ol className="mt-4 space-y-4 text-[0.94rem] text-blue-grey">
                  <li className="flex gap-3">
                    <span className="font-mono text-[0.8rem] font-bold text-teal-accessible">01</span>
                    <span>
                      <strong className="text-navy">We read your message carefully.</strong> A member of our team reviews your enquiry and the context you share.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-[0.8rem] font-bold text-teal-accessible">02</span>
                    <span>
                      <strong className="text-navy">We reply with questions or next steps.</strong>
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-[0.8rem] font-bold text-teal-accessible">03</span>
                    <span>
                      <strong className="text-navy">We arrange a conversation if it makes sense.</strong> We discuss goals, constraints and whether BloomStack is the right fit.
                    </span>
                  </li>
                </ol>
              </div>

              <div className="rounded-2xl border border-aqua/25 bg-navy p-6 text-white on-dark sm:p-7" data-surface="dark">
                <h2 className="font-display text-[1.3rem] font-bold text-white">
                  Need a project estimate?
                </h2>
                <p className="mt-2.5 text-[0.94rem] leading-[1.68] text-slate-on-dark">
                  If you already know what you need and would like a scoped estimate, use our project enquiry form. It asks for the details that help us respond more precisely.
                </p>
                <Link
                  href="/get-a-quote"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-aqua px-5 py-3 text-[0.9rem] font-semibold text-navy transition-colors hover:bg-aqua-soft"
                >
                  Get a Project Estimate
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="heading-section text-navy">Frequently asked questions</h2>
              <p className="mt-3 text-[0.96rem] text-blue-grey">
                Looking for roles instead? Visit our{' '}
                <Link href="/careers" className="font-semibold text-teal-accessible hover:underline">
                  Careers page
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <Accordion items={CONTACT_FAQS} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

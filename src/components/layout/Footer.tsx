import Link from 'next/link';
import { BrandMark } from '@/components/BrandMark';
import { SERVICES } from '@/content/services';
import { getCopyrightLine, SITE_CONFIG } from '@/content/site-config';

const COMPANY_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Our Work', href: '/our-work' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
];

const RESOURCE_LINKS = [
  { label: 'Insights', href: '/insights' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Process', href: '/process' },
  { label: 'Technologies', href: '/technologies' },
];

const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Service', href: '/terms-of-service' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
  { label: 'Accessibility Statement', href: '/accessibility' },
];

export function Footer() {
  return (
    <footer
      data-surface="dark"
      data-animate="footer"
      className="on-dark border-t border-aqua/15 bg-navy-deep text-white"
    >
      <div className="container-site py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block rounded-md focus-visible:outline-aqua">
              <BrandMark variant="dark" showTagline />
            </Link>
            <p className="mt-5 max-w-sm text-[0.9375rem] leading-[1.7] text-slate-on-dark">
              {SITE_CONFIG.footerDescription}
            </p>

            {/* Render verified contact details only */}
            {(SITE_CONFIG.contactEmail || SITE_CONFIG.phone || SITE_CONFIG.location) && (
              <ul className="mt-6 space-y-2 text-[0.9rem] text-slate-on-dark">
                {SITE_CONFIG.contactEmail && (
                  <li>
                    <a
                      href={`mailto:${SITE_CONFIG.contactEmail}`}
                      className="text-aqua hover:text-white transition-colors"
                    >
                      {SITE_CONFIG.contactEmail}
                    </a>
                  </li>
                )}
                {SITE_CONFIG.phone && (
                  <li>
                    <a
                      href={`tel:${SITE_CONFIG.phone}`}
                      className="hover:text-white transition-colors"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  </li>
                )}
                {SITE_CONFIG.location && <li>{SITE_CONFIG.location}</li>}
              </ul>
            )}

            {/* Render verified social profiles only */}
            {SITE_CONFIG.socialProfiles.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {SITE_CONFIG.socialProfiles.map((profile) => (
                  <a
                    key={profile.url}
                    href={profile.url}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="rounded-md border border-white/15 px-3 py-1.5 text-[0.82rem] font-medium text-slate-on-dark transition-colors hover:border-aqua hover:text-aqua"
                  >
                    {profile.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-display text-[0.875rem] font-bold uppercase tracking-[0.06em] text-aqua">
                Services
              </h2>
              <ul className="mt-4 space-y-2.5 text-[0.875rem]">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={service.href}
                      className="text-slate-on-dark transition-colors hover:text-white"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-[0.875rem] font-bold uppercase tracking-[0.06em] text-aqua">
                Company
              </h2>
              <ul className="mt-4 space-y-2.5 text-[0.875rem]">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-on-dark transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-[0.875rem] font-bold uppercase tracking-[0.06em] text-aqua">
                Resources
              </h2>
              <ul className="mt-4 space-y-2.5 text-[0.875rem]">
                {RESOURCE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-on-dark transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-display text-[0.875rem] font-bold uppercase tracking-[0.06em] text-aqua">
                Legal
              </h2>
              <ul className="mt-4 space-y-2.5 text-[0.875rem]">
                {LEGAL_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-on-dark transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-[0.84rem] text-slate-on-dark sm:flex-row sm:items-center">
          <p>{getCopyrightLine()}</p>
          <p className="text-aqua/90">{SITE_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

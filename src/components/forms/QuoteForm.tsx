'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import { QUOTE_SERVICE_OPTIONS, QUOTE_TIMEFRAME_OPTIONS } from '@/lib/enquiry';
import { SITE_CONFIG } from '@/content/site-config';

interface FieldErrors {
  fullName?: string;
  email?: string;
  company?: string;
  services?: string;
  projectDescription?: string;
  timeframe?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function QuoteForm() {
  const router = useRouter();
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const [startedAt, setStartedAt] = useState<number>(0);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [services, setServices] = useState<string[]>([]);
  const [projectDescription, setProjectDescription] = useState('');
  const [existingSystem, setExistingSystem] = useState('');
  const [timeframe, setTimeframe] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [linksOrNotes, setLinksOrNotes] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  const focusSummary = () => {
    requestAnimationFrame(() => errorSummaryRef.current?.focus());
  };

  const toggleService = (option: string) => {
    setServices((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
    if (fieldErrors.services) setFieldErrors((p) => ({ ...p, services: undefined }));
  };

  const validateClient = (): FieldErrors => {
    const errors: FieldErrors = {};
    if (!fullName.trim()) errors.fullName = 'Please complete this field.';
    if (!email.trim()) {
      errors.email = 'Please complete this field.';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!company.trim()) errors.company = 'Please complete this field.';
    if (services.length === 0) errors.services = 'Please select at least one service option.';
    if (!projectDescription.trim()) errors.projectDescription = 'Please complete this field.';
    if (!timeframe) errors.timeframe = 'Please select a preferred start timeframe.';
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    setServerError(null);
    const errors = validateClient();
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      focusSummary();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'quote',
          fullName: fullName.trim(),
          email: email.trim(),
          company: company.trim(),
          role: role.trim(),
          services,
          projectDescription: projectDescription.trim(),
          existingSystem: existingSystem.trim(),
          timeframe,
          budgetRange: budgetRange.trim(),
          linksOrNotes: linksOrNotes.trim(),
          website,
          startedAt: startedAt || Date.now() - 3000,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: FieldErrors;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(
          data?.error ||
            (SITE_CONFIG.contactEmail
              ? `Something went wrong while sending your request. Please try again, or email us at ${SITE_CONFIG.contactEmail}.`
              : 'Something went wrong while sending your request. Please try again.')
        );
        focusSummary();
        setSubmitting(false);
        return;
      }

      try {
        sessionStorage.setItem('bs_enquiry_confirmed', String(Date.now()));
      } catch {
        // Fallback handled if storage unavailable
      }
      router.push('/thank-you');
    } catch {
      setServerError('Something went wrong while sending your request. Please try again.');
      focusSummary();
      setSubmitting(false);
    }
  };

  const hasErrors = Boolean(serverError) || Object.keys(fieldErrors).length > 0;

  return (
    <div>
      <noscript>
        <div className="mb-6 rounded-lg border border-mist-border bg-mist p-4 text-[0.9375rem] text-navy">
          JavaScript is required to submit this project estimate form.
          {SITE_CONFIG.contactEmail && (
            <>
              {' '}
              You can email us directly at{' '}
              <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="font-semibold text-teal-accessible underline">
                {SITE_CONFIG.contactEmail}
              </a>
              .
            </>
          )}
        </div>
      </noscript>

      <form onSubmit={handleSubmit} noValidate className="space-y-6" data-animate="form-fields">
        {hasErrors && (
          <div
            ref={errorSummaryRef}
            tabIndex={-1}
            role="alert"
            aria-live="assertive"
            className="rounded-lg border border-danger-border bg-danger-bg p-4 text-[0.9375rem] text-danger"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold">
                  {serverError || 'Please review the highlighted fields below.'}
                </p>
                {Object.keys(fieldErrors).length > 0 && (
                  <ul className="mt-2 list-disc pl-5 text-[0.875rem]">
                    {Object.entries(fieldErrors).map(([key, msg]) => (
                      <li key={key}>{msg}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Honeypot */}
        <div aria-hidden="true" className="hidden">
          <label htmlFor="quote-website">Leave this field empty</label>
          <input
            id="quote-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="quote-full-name" className="mb-1.5 block text-[0.9rem] font-semibold text-navy">
              Full name <span className="text-danger">*</span>
            </label>
            <input
              id="quote-full-name"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (fieldErrors.fullName) setFieldErrors((p) => ({ ...p, fullName: undefined }));
              }}
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={fieldErrors.fullName ? 'quote-full-name-error' : undefined}
              className={`w-full rounded-lg border bg-white px-4 py-3 text-[0.95rem] text-navy transition-colors focus:border-teal-accessible focus:outline-none focus:ring-2 focus:ring-teal-accessible/20 ${
                fieldErrors.fullName ? 'border-danger' : 'border-mist-border'
              }`}
            />
            {fieldErrors.fullName && (
              <p id="quote-full-name-error" className="mt-1.5 text-[0.84rem] text-danger">
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="quote-email" className="mb-1.5 block text-[0.9rem] font-semibold text-navy">
              Work email <span className="text-danger">*</span>
            </label>
            <input
              id="quote-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }));
              }}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? 'quote-email-error' : undefined}
              className={`w-full rounded-lg border bg-white px-4 py-3 text-[0.95rem] text-navy transition-colors focus:border-teal-accessible focus:outline-none focus:ring-2 focus:ring-teal-accessible/20 ${
                fieldErrors.email ? 'border-danger' : 'border-mist-border'
              }`}
            />
            {fieldErrors.email && (
              <p id="quote-email-error" className="mt-1.5 text-[0.84rem] text-danger">
                {fieldErrors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="quote-company" className="mb-1.5 block text-[0.9rem] font-semibold text-navy">
              Company <span className="text-danger">*</span>
            </label>
            <input
              id="quote-company"
              name="company"
              type="text"
              required
              autoComplete="organization"
              value={company}
              onChange={(e) => {
                setCompany(e.target.value);
                if (fieldErrors.company) setFieldErrors((p) => ({ ...p, company: undefined }));
              }}
              aria-invalid={Boolean(fieldErrors.company)}
              aria-describedby={fieldErrors.company ? 'quote-company-error' : undefined}
              className={`w-full rounded-lg border bg-white px-4 py-3 text-[0.95rem] text-navy transition-colors focus:border-teal-accessible focus:outline-none focus:ring-2 focus:ring-teal-accessible/20 ${
                fieldErrors.company ? 'border-danger' : 'border-mist-border'
              }`}
            />
            {fieldErrors.company && (
              <p id="quote-company-error" className="mt-1.5 text-[0.84rem] text-danger">
                {fieldErrors.company}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="quote-role" className="mb-1.5 block text-[0.9rem] font-semibold text-navy">
              Role <span className="font-normal text-blue-grey">(optional)</span>
            </label>
            <input
              id="quote-role"
              name="role"
              type="text"
              autoComplete="organization-title"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-lg border border-mist-border bg-white px-4 py-3 text-[0.95rem] text-navy transition-colors focus:border-teal-accessible focus:outline-none focus:ring-2 focus:ring-teal-accessible/20"
            />
          </div>
        </div>

        {/* Services needed checkboxes */}
        <fieldset
          aria-describedby={fieldErrors.services ? 'quote-services-error' : undefined}
        >
          <legend className="mb-2.5 text-[0.9rem] font-semibold text-navy">
            Services needed <span className="text-danger">*</span>
          </legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {QUOTE_SERVICE_OPTIONS.map((option) => {
              const checked = services.includes(option);
              return (
                <label
                  key={option}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-[0.9rem] transition-colors ${
                    checked
                      ? 'border-teal-accessible bg-teal-soft/60 font-medium text-navy'
                      : 'border-mist-border bg-white text-blue-grey hover:border-teal/50'
                  }`}
                >
                  <input
                    type="checkbox"
                    name="services"
                    value={option}
                    checked={checked}
                    onChange={() => toggleService(option)}
                    className="h-4 w-4 accent-[#0B7173]"
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
          {fieldErrors.services && (
            <p id="quote-services-error" className="mt-1.5 text-[0.84rem] text-danger">
              {fieldErrors.services}
            </p>
          )}
        </fieldset>

        <div>
          <label htmlFor="quote-description" className="mb-1.5 block text-[0.9rem] font-semibold text-navy">
            Project description <span className="text-danger">*</span>
          </label>
          <p id="quote-description-help" className="mb-2 text-[0.86rem] text-blue-grey">
            What do you want this project to achieve for your business or your users? A sentence or two is enough.
          </p>
          <textarea
            id="quote-description"
            name="projectDescription"
            rows={5}
            required
            value={projectDescription}
            onChange={(e) => {
              setProjectDescription(e.target.value);
              if (fieldErrors.projectDescription) {
                setFieldErrors((p) => ({ ...p, projectDescription: undefined }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.projectDescription)}
            aria-describedby={
              fieldErrors.projectDescription
                ? 'quote-description-help quote-description-error'
                : 'quote-description-help'
            }
            className={`w-full resize-y rounded-lg border bg-white px-4 py-3 text-[0.95rem] text-navy transition-colors focus:border-teal-accessible focus:outline-none focus:ring-2 focus:ring-teal-accessible/20 ${
              fieldErrors.projectDescription ? 'border-danger' : 'border-mist-border'
            }`}
          />
          {fieldErrors.projectDescription && (
            <p id="quote-description-error" className="mt-1.5 text-[0.84rem] text-danger">
              {fieldErrors.projectDescription}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="quote-existing" className="mb-1.5 block text-[0.9rem] font-semibold text-navy">
              Existing website or system <span className="font-normal text-blue-grey">(optional)</span>
            </label>
            <input
              id="quote-existing"
              name="existingSystem"
              type="text"
              placeholder="e.g. https://example.com or internal tool"
              value={existingSystem}
              onChange={(e) => setExistingSystem(e.target.value)}
              className="w-full rounded-lg border border-mist-border bg-white px-4 py-3 text-[0.95rem] text-navy placeholder:text-blue-grey/55 transition-colors focus:border-teal-accessible focus:outline-none focus:ring-2 focus:ring-teal-accessible/20"
            />
          </div>

          <div>
            <label htmlFor="quote-timeframe" className="mb-1.5 block text-[0.9rem] font-semibold text-navy">
              Preferred start timeframe <span className="text-danger">*</span>
            </label>
            <select
              id="quote-timeframe"
              name="timeframe"
              required
              value={timeframe}
              onChange={(e) => {
                setTimeframe(e.target.value);
                if (fieldErrors.timeframe) setFieldErrors((p) => ({ ...p, timeframe: undefined }));
              }}
              aria-invalid={Boolean(fieldErrors.timeframe)}
              aria-describedby={fieldErrors.timeframe ? 'quote-timeframe-error' : undefined}
              className={`w-full rounded-lg border bg-white px-4 py-3 text-[0.95rem] text-navy transition-colors focus:border-teal-accessible focus:outline-none focus:ring-2 focus:ring-teal-accessible/20 ${
                fieldErrors.timeframe ? 'border-danger' : 'border-mist-border'
              }`}
            >
              <option value="">Select a timeframe</option>
              {QUOTE_TIMEFRAME_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {fieldErrors.timeframe && (
              <p id="quote-timeframe-error" className="mt-1.5 text-[0.84rem] text-danger">
                {fieldErrors.timeframe}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="quote-budget" className="mb-1.5 block text-[0.9rem] font-semibold text-navy">
            Budget range <span className="font-normal text-blue-grey">(optional)</span>
          </label>
          <p id="quote-budget-help" className="mb-2 text-[0.84rem] text-blue-grey">
            Share an approximate range and currency if you have one in mind, or leave blank.
          </p>
          <input
            id="quote-budget"
            name="budgetRange"
            type="text"
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            aria-describedby="quote-budget-help"
            className="w-full rounded-lg border border-mist-border bg-white px-4 py-3 text-[0.95rem] text-navy transition-colors focus:border-teal-accessible focus:outline-none focus:ring-2 focus:ring-teal-accessible/20"
          />
        </div>

        <div>
          <label htmlFor="quote-links" className="mb-1.5 block text-[0.9rem] font-semibold text-navy">
            Links or notes <span className="font-normal text-blue-grey">(optional)</span>
          </label>
          <textarea
            id="quote-links"
            name="linksOrNotes"
            rows={3}
            value={linksOrNotes}
            onChange={(e) => setLinksOrNotes(e.target.value)}
            className="w-full resize-y rounded-lg border border-mist-border bg-white px-4 py-3 text-[0.95rem] text-navy transition-colors focus:border-teal-accessible focus:outline-none focus:ring-2 focus:ring-teal-accessible/20"
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-accessible px-6 py-3.5 text-[0.95rem] font-semibold text-white transition-colors hover:bg-teal-hover disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending request...
              </>
            ) : (
              <>
                Request My Project Estimate
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>

          <p className="mt-4 text-[0.84rem] leading-relaxed text-blue-grey">
            By submitting this form, you agree that BloomStack may use your information to respond to your request. Read our{' '}
            <Link href="/privacy-policy" className="font-medium text-teal-accessible underline underline-offset-2 hover:text-navy">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </form>
    </div>
  );
}

'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import { CONTACT_TOPIC_OPTIONS } from '@/lib/enquiry';
import { SITE_CONFIG } from '@/content/site-config';

interface FieldErrors {
  fullName?: string;
  email?: string;
  company?: string;
  topic?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const router = useRouter();
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const [startedAt, setStartedAt] = useState<number>(0);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState<string>('');
  const [message, setMessage] = useState('');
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

  const validateClient = (): FieldErrors => {
    const errors: FieldErrors = {};
    if (!fullName.trim()) errors.fullName = 'Please complete this field.';
    if (!email.trim()) {
      errors.email = 'Please complete this field.';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!topic) errors.topic = 'Please select a topic.';
    if (!message.trim()) errors.message = 'Please complete this field.';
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
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'contact',
          fullName: fullName.trim(),
          email: email.trim(),
          company: company.trim(),
          topic,
          message: message.trim(),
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

      // Store ONLY a one-time flag (never form values)
      try {
        sessionStorage.setItem('bs_enquiry_confirmed', String(Date.now()));
      } catch {
        // Fallback handled gracefully if sessionStorage is unavailable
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
          JavaScript is required to submit this form.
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

      <form onSubmit={handleSubmit} noValidate className="space-y-5" data-animate="form-fields">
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

        {/* Honeypot (hidden from human users and assistive tech) */}
        <div aria-hidden="true" className="hidden">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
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
            <label htmlFor="contact-full-name" className="mb-1.5 block text-[0.9rem] font-semibold text-navy">
              Full name <span className="text-danger">*</span>
            </label>
            <input
              id="contact-full-name"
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
              aria-describedby={fieldErrors.fullName ? 'contact-full-name-error' : undefined}
              className={`w-full rounded-lg border bg-white px-4 py-3 text-[0.95rem] text-navy placeholder:text-blue-grey/60 transition-colors focus:border-teal-accessible focus:outline-none focus:ring-2 focus:ring-teal-accessible/20 ${
                fieldErrors.fullName ? 'border-danger' : 'border-mist-border'
              }`}
            />
            {fieldErrors.fullName && (
              <p id="contact-full-name-error" className="mt-1.5 text-[0.84rem] text-danger">
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-[0.9rem] font-semibold text-navy">
              Work email <span className="text-danger">*</span>
            </label>
            <input
              id="contact-email"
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
              aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
              className={`w-full rounded-lg border bg-white px-4 py-3 text-[0.95rem] text-navy placeholder:text-blue-grey/60 transition-colors focus:border-teal-accessible focus:outline-none focus:ring-2 focus:ring-teal-accessible/20 ${
                fieldErrors.email ? 'border-danger' : 'border-mist-border'
              }`}
            />
            {fieldErrors.email && (
              <p id="contact-email-error" className="mt-1.5 text-[0.84rem] text-danger">
                {fieldErrors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-company" className="mb-1.5 block text-[0.9rem] font-semibold text-navy">
              Company <span className="font-normal text-blue-grey">(optional)</span>
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              autoComplete="organization"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full rounded-lg border border-mist-border bg-white px-4 py-3 text-[0.95rem] text-navy transition-colors focus:border-teal-accessible focus:outline-none focus:ring-2 focus:ring-teal-accessible/20"
            />
          </div>

          <div>
            <label htmlFor="contact-topic" className="mb-1.5 block text-[0.9rem] font-semibold text-navy">
              What would you like to discuss? <span className="text-danger">*</span>
            </label>
            <select
              id="contact-topic"
              name="topic"
              required
              value={topic}
              onChange={(e) => {
                setTopic(e.target.value);
                if (fieldErrors.topic) setFieldErrors((p) => ({ ...p, topic: undefined }));
              }}
              aria-invalid={Boolean(fieldErrors.topic)}
              aria-describedby={fieldErrors.topic ? 'contact-topic-error' : undefined}
              className={`w-full rounded-lg border bg-white px-4 py-3 text-[0.95rem] text-navy transition-colors focus:border-teal-accessible focus:outline-none focus:ring-2 focus:ring-teal-accessible/20 ${
                fieldErrors.topic ? 'border-danger' : 'border-mist-border'
              }`}
            >
              <option value="">Select a topic</option>
              {CONTACT_TOPIC_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {fieldErrors.topic && (
              <p id="contact-topic-error" className="mt-1.5 text-[0.84rem] text-danger">
                {fieldErrors.topic}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-1.5 block text-[0.9rem] font-semibold text-navy">
            Your message <span className="text-danger">*</span>
          </label>
          <p id="contact-message-help" className="mb-2 text-[0.86rem] text-blue-grey">
            A few sentences are enough. What are you trying to achieve, and what is getting in the way?
          </p>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (fieldErrors.message) setFieldErrors((p) => ({ ...p, message: undefined }));
            }}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={
              fieldErrors.message
                ? 'contact-message-help contact-message-error'
                : 'contact-message-help'
            }
            className={`w-full resize-y rounded-lg border bg-white px-4 py-3 text-[0.95rem] text-navy transition-colors focus:border-teal-accessible focus:outline-none focus:ring-2 focus:ring-teal-accessible/20 ${
              fieldErrors.message ? 'border-danger' : 'border-mist-border'
            }`}
          />
          {fieldErrors.message && (
            <p id="contact-message-error" className="mt-1.5 text-[0.84rem] text-danger">
              {fieldErrors.message}
            </p>
          )}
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
                Sending message...
              </>
            ) : (
              <>
                Send Your Message
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>

          <p className="mt-4 text-[0.84rem] leading-relaxed text-blue-grey">
            By sending this message, you agree that BloomStack may use your details to respond to your enquiry. Read our{' '}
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
